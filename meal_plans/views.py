from rest_framework import viewsets, status, filters
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from django.utils import timezone
from django.http import HttpResponse
from datetime import datetime, timedelta
from .models import MealPlan, Meal
from .serializers import (
    MealPlanSerializer, MealPlanListSerializer, MealSerializer,
    WeeklyMealPlanSerializer, MealPlanCalendarSerializer,
    ShoppingListSerializer, CombinedShoppingListSerializer
)
from .utils import (
    ShoppingListGenerator, generate_shopping_list_for_meal_plan,
    generate_shopping_list_for_multiple_meal_plans
)
from recipes.models import Recipe


class MealPlanViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['start_date', 'end_date']
    search_fields = ['name']
    ordering_fields = ['start_date', 'created_at', 'name']
    ordering = ['-start_date']

    def get_queryset(self):
        return MealPlan.objects.filter(user=self.request.user).prefetch_related(
            'meals__recipe'
        )

    def get_serializer_class(self):
        if self.action == 'list':
            return MealPlanListSerializer
        elif self.action == 'create_weekly':
            return WeeklyMealPlanSerializer
        elif self.action == 'calendar_view':
            return MealPlanCalendarSerializer
        elif self.action == 'shopping_list':
            return ShoppingListSerializer
        elif self.action == 'combined_shopping_list':
            return CombinedShoppingListSerializer
        return MealPlanSerializer

    @action(detail=False, methods=['post'])
    def create_weekly(self, request):
        """Create a weekly meal plan template"""
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            meal_plan = serializer.save()
            response_serializer = MealPlanSerializer(meal_plan, context={'request': request})
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get'])
    def calendar_view(self, request, pk=None):
        """Get meal plan in calendar format"""
        meal_plan = self.get_object()
        serializer = self.get_serializer(meal_plan)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def add_meal(self, request, pk=None):
        """Add a single meal to the meal plan"""
        meal_plan = self.get_object()
        
        # Validate recipe belongs to user
        recipe_id = request.data.get('recipe')
        try:
            recipe = Recipe.objects.get(id=recipe_id, user=request.user)
        except Recipe.DoesNotExist:
            return Response(
                {'error': 'Recipe not found or not owned by user'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Validate date is within meal plan range
        meal_date = datetime.strptime(request.data.get('date'), '%Y-%m-%d').date()
        if not (meal_plan.start_date <= meal_date <= meal_plan.end_date):
            return Response(
                {'error': 'Meal date is outside meal plan range'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Create meal
        meal_data = request.data.copy()
        meal_data['meal_plan'] = meal_plan.id
        
        serializer = MealSerializer(data=meal_data, context={'request': request})
        if serializer.is_valid():
            meal = Meal.objects.create(
                meal_plan=meal_plan,
                recipe=recipe,
                date=meal_date,
                meal_type=request.data.get('meal_type'),
                servings=request.data.get('servings', 1)
            )
            response_serializer = MealSerializer(meal, context={'request': request})
            return Response(response_serializer.data, status=status.HTTP_201_CREATED)
        
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['delete'])
    def remove_meal(self, request, pk=None):
        """Remove a meal from the meal plan"""
        meal_plan = self.get_object()
        meal_id = request.data.get('meal_id')
        
        try:
            meal = Meal.objects.get(id=meal_id, meal_plan=meal_plan)
            meal.delete()
            return Response({'message': 'Meal removed successfully'})
        except Meal.DoesNotExist:
            return Response(
                {'error': 'Meal not found'}, 
                status=status.HTTP_404_NOT_FOUND
            )

    @action(detail=False, methods=['get'])
    def current_week(self, request):
        """Get meal plans for the current week"""
        today = timezone.now().date()
        start_of_week = today - timedelta(days=today.weekday())
        end_of_week = start_of_week + timedelta(days=6)
        
        meal_plans = self.get_queryset().filter(
            start_date__lte=end_of_week,
            end_date__gte=start_of_week
        )
        
        serializer = self.get_serializer(meal_plans, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def upcoming(self, request):
        """Get upcoming meal plans"""
        today = timezone.now().date()
        meal_plans = self.get_queryset().filter(start_date__gte=today)
        
        serializer = self.get_serializer(meal_plans, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def shopping_list(self, request, pk=None):
        """Generate shopping list for this meal plan"""
        meal_plan = self.get_object()
        
        try:
            shopping_list = generate_shopping_list_for_meal_plan(meal_plan.id, request.user)
            
            response_data = {
                'meal_plan_name': meal_plan.name,
                'meal_plan_id': meal_plan.id,
                'items': shopping_list
            }
            
            serializer = self.get_serializer(response_data)
            return Response(serializer.data)
            
        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=True, methods=['get'])
    def shopping_list_csv(self, request, pk=None):
        """Download shopping list as CSV"""
        meal_plan = self.get_object()
        
        try:
            generator = ShoppingListGenerator(meal_plan)
            return generator.get_csv_response()
            
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['post'])
    def combined_shopping_list(self, request):
        """Generate combined shopping list for multiple meal plans"""
        serializer = self.get_serializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        meal_plan_ids = serializer.validated_data['meal_plan_ids']
        
        try:
            shopping_list = generate_shopping_list_for_multiple_meal_plans(
                meal_plan_ids, request.user
            )
            
            response_data = {
                'items': shopping_list
            }
            
            response_serializer = self.get_serializer(response_data)
            return Response(response_serializer.data)
            
        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['post'])
    def combined_shopping_list_csv(self, request):
        """Download combined shopping list as CSV"""
        meal_plan_ids = request.data.get('meal_plan_ids', [])
        
        if not meal_plan_ids:
            return Response(
                {'error': 'meal_plan_ids is required'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        try:
            shopping_list = generate_shopping_list_for_multiple_meal_plans(
                meal_plan_ids, request.user
            )
            
            # Generate CSV response
            from io import StringIO
            import csv
            
            output = StringIO()
            writer = csv.writer(output)
            writer.writerow(['Ingredient', 'Quantity', 'Unit', 'Notes'])
            
            for item in shopping_list:
                writer.writerow([
                    item['ingredient'],
                    item['quantity'],
                    item['unit'],
                    item['notes']
                ])
            
            csv_content = output.getvalue()
            response = HttpResponse(csv_content, content_type='text/csv')
            response['Content-Disposition'] = 'attachment; filename="combined_shopping_list.csv"'
            return response
            
        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


class MealViewSet(viewsets.ModelViewSet):
    serializer_class = MealSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ['meal_type', 'date']
    ordering_fields = ['date', 'meal_type']
    ordering = ['date', 'meal_type']

    def get_queryset(self):
        return Meal.objects.filter(
            meal_plan__user=self.request.user
        ).select_related('recipe', 'meal_plan')

    @action(detail=False, methods=['get'])
    def today(self, request):
        """Get today's meals"""
        today = timezone.now().date()
        meals = self.get_queryset().filter(date=today)
        serializer = self.get_serializer(meals, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def this_week(self, request):
        """Get this week's meals"""
        today = timezone.now().date()
        start_of_week = today - timedelta(days=today.weekday())
        end_of_week = start_of_week + timedelta(days=6)
        
        meals = self.get_queryset().filter(
            date__range=[start_of_week, end_of_week]
        )
        serializer = self.get_serializer(meals, many=True)
        return Response(serializer.data)
