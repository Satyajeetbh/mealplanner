from rest_framework import serializers
from django.utils import timezone
from datetime import datetime, timedelta
from .models import MealPlan, Meal
from recipes.models import Recipe
from recipes.serializers import RecipeListSerializer


class MealSerializer(serializers.ModelSerializer):
    recipe_title = serializers.CharField(source='recipe.title', read_only=True)
    recipe_cook_time = serializers.IntegerField(source='recipe.cook_time_minutes', read_only=True)
    recipe = serializers.PrimaryKeyRelatedField(queryset=Recipe.objects.all())

    class Meta:
        model = Meal
        fields = [
            'id', 'recipe', 'recipe_title', 'recipe_cook_time', 
            'date', 'meal_type', 'servings'
        ]
        read_only_fields = ['id']

    def validate_recipe(self, value):
        """Ensure user can only assign their own recipes"""
        request = self.context.get('request')
        if request and value.user != request.user:
            raise serializers.ValidationError("You can only use your own recipes")
        return value


class MealCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Meal
        fields = ['recipe', 'date', 'meal_type', 'servings']

    def validate_recipe(self, value):
        """Ensure user can only assign their own recipes"""
        request = self.context.get('request')
        if request and value.user != request.user:
            raise serializers.ValidationError("You can only use your own recipes")
        return value


class MealPlanSerializer(serializers.ModelSerializer):
    meals = MealSerializer(many=True, read_only=True)
    meals_data = MealCreateSerializer(many=True, write_only=True, required=False)
    user = serializers.StringRelatedField(read_only=True)
    total_meals = serializers.SerializerMethodField()

    class Meta:
        model = MealPlan
        fields = [
            'id', 'name', 'start_date', 'end_date', 'meals', 'meals_data',
            'user', 'total_meals', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']

    def get_total_meals(self, obj):
        return obj.meals.count()

    def validate(self, attrs):
        start_date = attrs.get('start_date')
        end_date = attrs.get('end_date')
        
        if start_date and end_date and start_date > end_date:
            raise serializers.ValidationError("Start date must be before end date")
        
        return attrs

    def create(self, validated_data):
        meals_data = validated_data.pop('meals_data', [])
        validated_data['user'] = self.context['request'].user
        meal_plan = MealPlan.objects.create(**validated_data)
        
        # Create meals
        for meal_data in meals_data:
            # Validate that meal date is within meal plan range
            meal_date = meal_data['date']
            if not (meal_plan.start_date <= meal_date <= meal_plan.end_date):
                raise serializers.ValidationError(
                    f"Meal date {meal_date} is outside meal plan range"
                )
            
            Meal.objects.create(meal_plan=meal_plan, **meal_data)
        
        return meal_plan

    def update(self, instance, validated_data):
        meals_data = validated_data.pop('meals_data', None)
        
        # Update basic fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        # Update meals if provided
        if meals_data is not None:
            # Clear existing meals
            instance.meals.all().delete()
            
            # Add new meals
            for meal_data in meals_data:
                # Validate that meal date is within meal plan range
                meal_date = meal_data['date']
                if not (instance.start_date <= meal_date <= instance.end_date):
                    raise serializers.ValidationError(
                        f"Meal date {meal_date} is outside meal plan range"
                    )
                
                Meal.objects.create(meal_plan=instance, **meal_data)
        
        return instance


class MealPlanListSerializer(serializers.ModelSerializer):
    """Simplified serializer for meal plan lists"""
    total_meals = serializers.SerializerMethodField()
    duration_days = serializers.SerializerMethodField()

    class Meta:
        model = MealPlan
        fields = [
            'id', 'name', 'start_date', 'end_date', 'total_meals', 
            'duration_days', 'created_at'
        ]

    def get_total_meals(self, obj):
        return obj.meals.count()

    def get_duration_days(self, obj):
        return (obj.end_date - obj.start_date).days + 1


class WeeklyMealPlanSerializer(serializers.Serializer):
    """Serializer for creating a weekly meal plan template"""
    name = serializers.CharField(max_length=100)
    start_date = serializers.DateField()
    
    def create(self, validated_data):
        user = self.context['request'].user
        start_date = validated_data['start_date']
        end_date = start_date + timedelta(days=6)  # 7-day week
        
        meal_plan = MealPlan.objects.create(
            user=user,
            name=validated_data['name'],
            start_date=start_date,
            end_date=end_date
        )
        
        return meal_plan


class MealPlanCalendarSerializer(serializers.ModelSerializer):
    """Serializer for calendar view of meal plans"""
    meals_by_date = serializers.SerializerMethodField()

    class Meta:
        model = MealPlan
        fields = ['id', 'name', 'start_date', 'end_date', 'meals_by_date']

    def get_meals_by_date(self, obj):
        meals_dict = {}
        for meal in obj.meals.all().select_related('recipe'):
            date_str = meal.date.strftime('%Y-%m-%d')
            if date_str not in meals_dict:
                meals_dict[date_str] = []
            
            meals_dict[date_str].append({
                'id': meal.id,
                'meal_type': meal.meal_type,
                'recipe_title': meal.recipe.title,
                'recipe_id': meal.recipe.id,
                'servings': meal.servings,
                'cook_time': meal.recipe.cook_time_minutes
            })
        
        return meals_dict


class ShoppingListItemSerializer(serializers.Serializer):
    """Serializer for individual shopping list items"""
    ingredient = serializers.CharField()
    quantity = serializers.FloatField()
    unit = serializers.CharField()
    notes = serializers.CharField(allow_blank=True)


class ShoppingListSerializer(serializers.Serializer):
    """Serializer for complete shopping list"""
    meal_plan_name = serializers.CharField()
    meal_plan_id = serializers.IntegerField()
    items = ShoppingListItemSerializer(many=True)
    total_items = serializers.SerializerMethodField()

    def get_total_items(self, obj):
        return len(obj.get('items', []))


class CombinedShoppingListSerializer(serializers.Serializer):
    """Serializer for shopping lists from multiple meal plans"""
    meal_plan_ids = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True
    )
    items = ShoppingListItemSerializer(many=True, read_only=True)
    total_items = serializers.SerializerMethodField(read_only=True)

    def get_total_items(self, obj):
        return len(obj.get('items', []))
