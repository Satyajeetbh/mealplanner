from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token
from .models import Tag, Ingredient, Recipe, RecipeIngredient


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password_confirm', 'first_name', 'last_name']

    def validate(self, attrs):
        if attrs['password'] != attrs['password_confirm']:
            raise serializers.ValidationError("Passwords don't match")
        return attrs

    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        Token.objects.create(user=user)  # Create token for new user
        return user


class UserLoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        username = attrs.get('username')
        password = attrs.get('password')

        if username and password:
            user = authenticate(username=username, password=password)
            if not user:
                raise serializers.ValidationError('Invalid credentials')
            if not user.is_active:
                raise serializers.ValidationError('User account is disabled')
            attrs['user'] = user
        else:
            raise serializers.ValidationError('Must include username and password')
        
        return attrs


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'date_joined']
        read_only_fields = ['id', 'date_joined']


class TagSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tag
        fields = ['id', 'name', 'created_at']
        read_only_fields = ['id', 'created_at']

    def create(self, validated_data):
        validated_data['user'] = self.context['request'].user
        return super().create(validated_data)


class IngredientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Ingredient
        fields = ['id', 'name', 'created_at']
        read_only_fields = ['id', 'created_at']


class RecipeIngredientSerializer(serializers.ModelSerializer):
    ingredient_name = serializers.CharField(source='ingredient.name', read_only=True)
    ingredient = serializers.PrimaryKeyRelatedField(queryset=Ingredient.objects.all())

    class Meta:
        model = RecipeIngredient
        fields = ['id', 'ingredient', 'ingredient_name', 'quantity', 'unit', 'note']
        read_only_fields = ['id']


class RecipeIngredientCreateSerializer(serializers.ModelSerializer):
    ingredient_name = serializers.CharField(write_only=True)

    class Meta:
        model = RecipeIngredient
        fields = ['ingredient_name', 'quantity', 'unit', 'note']

    def create(self, validated_data):
        ingredient_name = validated_data.pop('ingredient_name')
        ingredient, created = Ingredient.objects.get_or_create(
            name__iexact=ingredient_name,
            defaults={'name': ingredient_name}
        )
        validated_data['ingredient'] = ingredient
        return super().create(validated_data)


class RecipeSerializer(serializers.ModelSerializer):
    recipe_ingredients = RecipeIngredientSerializer(many=True, read_only=True)
    ingredients_data = RecipeIngredientCreateSerializer(many=True, write_only=True, required=False)
    tags = TagSerializer(many=True, read_only=True)
    tag_ids = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )
    user = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = Recipe
        fields = [
            'id', 'title', 'description', 'instructions', 'servings', 
            'cook_time_minutes', 'tags', 'tag_ids', 'recipe_ingredients', 
            'ingredients_data', 'user', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'user', 'created_at', 'updated_at']

    def create(self, validated_data):
        ingredients_data = validated_data.pop('ingredients_data', [])
        tag_ids = validated_data.pop('tag_ids', [])
        
        validated_data['user'] = self.context['request'].user
        recipe = Recipe.objects.create(**validated_data)
        
        # Add tags
        if tag_ids:
            user_tags = Tag.objects.filter(id__in=tag_ids, user=recipe.user)
            recipe.tags.set(user_tags)
        
        # Add ingredients
        for ingredient_data in ingredients_data:
            ingredient_name = ingredient_data['ingredient_name']
            ingredient, created = Ingredient.objects.get_or_create(
                name__iexact=ingredient_name,
                defaults={'name': ingredient_name}
            )
            RecipeIngredient.objects.create(
                recipe=recipe,
                ingredient=ingredient,
                quantity=ingredient_data['quantity'],
                unit=ingredient_data['unit'],
                note=ingredient_data.get('note', '')
            )
        
        return recipe

    def update(self, instance, validated_data):
        ingredients_data = validated_data.pop('ingredients_data', None)
        tag_ids = validated_data.pop('tag_ids', None)
        
        # Update basic fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        # Update tags
        if tag_ids is not None:
            user_tags = Tag.objects.filter(id__in=tag_ids, user=instance.user)
            instance.tags.set(user_tags)
        
        # Update ingredients
        if ingredients_data is not None:
            # Clear existing ingredients
            instance.recipe_ingredients.all().delete()
            
            # Add new ingredients
            for ingredient_data in ingredients_data:
                ingredient_name = ingredient_data['ingredient_name']
                ingredient, created = Ingredient.objects.get_or_create(
                    name__iexact=ingredient_name,
                    defaults={'name': ingredient_name}
                )
                RecipeIngredient.objects.create(
                    recipe=instance,
                    ingredient=ingredient,
                    quantity=ingredient_data['quantity'],
                    unit=ingredient_data['unit'],
                    note=ingredient_data.get('note', '')
                )
        
        return instance


class RecipeListSerializer(serializers.ModelSerializer):
    """Simplified serializer for recipe lists"""
    tags = TagSerializer(many=True, read_only=True)
    ingredient_count = serializers.SerializerMethodField()

    class Meta:
        model = Recipe
        fields = [
            'id', 'title', 'description', 'servings', 'cook_time_minutes', 
            'tags', 'ingredient_count', 'created_at'
        ]

    def get_ingredient_count(self, obj):
        return obj.recipe_ingredients.count()
