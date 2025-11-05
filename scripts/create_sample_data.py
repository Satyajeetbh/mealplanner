"""
Script to create sample data for testing the MealPlanner application.
Run this after setting up the database and creating a superuser.
"""

import os
import sys
import django
from datetime import date, timedelta

# Add the project root to the Python path
sys.path.append('/app')

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mealplanner.settings')
django.setup()

from django.contrib.auth.models import User
from recipes.models import Tag, Ingredient, Recipe, RecipeIngredient
from meal_plans.models import MealPlan, Meal


def create_sample_data():
    """Create sample data for testing"""
    
    # Create a test user (if not exists)
    user, created = User.objects.get_or_create(
        username='testuser',
        defaults={
            'email': 'test@example.com',
            'first_name': 'Test',
            'last_name': 'User'
        }
    )
    if created:
        user.set_password('testpass123')
        user.save()
        print(f"Created test user: {user.username}")
    else:
        print(f"Test user already exists: {user.username}")
    
    # Create tags
    tags_data = ['vegetarian', 'quick', 'healthy', 'comfort-food', 'breakfast']
    tags = []
    for tag_name in tags_data:
        tag, created = Tag.objects.get_or_create(
            name=tag_name,
            user=user
        )
        tags.append(tag)
        if created:
            print(f"Created tag: {tag_name}")
    
    # Create ingredients
    ingredients_data = [
        'eggs', 'milk', 'bread', 'butter', 'salt', 'pepper', 'olive oil',
        'onion', 'garlic', 'tomatoes', 'chicken breast', 'rice', 'pasta',
        'cheese', 'lettuce', 'carrots', 'potatoes', 'flour', 'sugar'
    ]
    ingredients = {}
    for ingredient_name in ingredients_data:
        ingredient, created = Ingredient.objects.get_or_create(
            name=ingredient_name
        )
        ingredients[ingredient_name] = ingredient
        if created:
            print(f"Created ingredient: {ingredient_name}")
    
    # Create sample recipes
    recipes_data = [
        {
            'title': 'Scrambled Eggs',
            'description': 'Simple and delicious scrambled eggs',
            'instructions': '1. Crack eggs into bowl\n2. Add milk and whisk\n3. Cook in buttered pan\n4. Season with salt and pepper',
            'servings': 2,
            'cook_time_minutes': 10,
            'tags': ['quick', 'breakfast'],
            'ingredients': [
                {'name': 'eggs', 'quantity': 4, 'unit': 'pieces'},
                {'name': 'milk', 'quantity': 0.25, 'unit': 'cup'},
                {'name': 'butter', 'quantity': 1, 'unit': 'tbsp'},
                {'name': 'salt', 'quantity': 0.5, 'unit': 'tsp'},
                {'name': 'pepper', 'quantity': 0.25, 'unit': 'tsp'}
            ]
        },
        {
            'title': 'Chicken Rice Bowl',
            'description': 'Healthy chicken and rice with vegetables',
            'instructions': '1. Cook rice\n2. Season and cook chicken\n3. Sauté vegetables\n4. Combine in bowl',
            'servings': 4,
            'cook_time_minutes': 30,
            'tags': ['healthy'],
            'ingredients': [
                {'name': 'chicken breast', 'quantity': 1, 'unit': 'lb'},
                {'name': 'rice', 'quantity': 1, 'unit': 'cup'},
                {'name': 'carrots', 'quantity': 2, 'unit': 'pieces', 'note': 'diced'},
                {'name': 'onion', 'quantity': 1, 'unit': 'pieces', 'note': 'diced'},
                {'name': 'olive oil', 'quantity': 2, 'unit': 'tbsp'},
                {'name': 'salt', 'quantity': 1, 'unit': 'tsp'},
                {'name': 'pepper', 'quantity': 0.5, 'unit': 'tsp'}
            ]
        },
        {
            'title': 'Pasta with Tomato Sauce',
            'description': 'Classic pasta with homemade tomato sauce',
            'instructions': '1. Cook pasta\n2. Sauté garlic and onion\n3. Add tomatoes and simmer\n4. Combine with pasta',
            'servings': 3,
            'cook_time_minutes': 25,
            'tags': ['vegetarian', 'comfort-food'],
            'ingredients': [
                {'name': 'pasta', 'quantity': 12, 'unit': 'oz'},
                {'name': 'tomatoes', 'quantity': 4, 'unit': 'pieces', 'note': 'diced'},
                {'name': 'garlic', 'quantity': 3, 'unit': 'cloves', 'note': 'minced'},
                {'name': 'onion', 'quantity': 1, 'unit': 'pieces', 'note': 'diced'},
                {'name': 'olive oil', 'quantity': 3, 'unit': 'tbsp'},
                {'name': 'salt', 'quantity': 1, 'unit': 'tsp'},
                {'name': 'pepper', 'quantity': 0.5, 'unit': 'tsp'}
            ]
        }
    ]
    
    recipes = []
    for recipe_data in recipes_data:
        recipe, created = Recipe.objects.get_or_create(
            title=recipe_data['title'],
            user=user,
            defaults={
                'description': recipe_data['description'],
                'instructions': recipe_data['instructions'],
                'servings': recipe_data['servings'],
                'cook_time_minutes': recipe_data['cook_time_minutes']
            }
        )
        
        if created:
            # Add tags
            recipe_tags = [tag for tag in tags if tag.name in recipe_data['tags']]
            recipe.tags.set(recipe_tags)
            
            # Add ingredients
            for ing_data in recipe_data['ingredients']:
                ingredient = ingredients[ing_data['name']]
                RecipeIngredient.objects.create(
                    recipe=recipe,
                    ingredient=ingredient,
                    quantity=ing_data['quantity'],
                    unit=ing_data['unit'],
                    note=ing_data.get('note', '')
                )
            
            print(f"Created recipe: {recipe.title}")
        
        recipes.append(recipe)
    
    # Create a sample meal plan
    start_date = date.today()
    end_date = start_date + timedelta(days=6)
    
    meal_plan, created = MealPlan.objects.get_or_create(
        name='Sample Week',
        user=user,
        start_date=start_date,
        end_date=end_date
    )
    
    if created:
        # Add some meals to the plan
        meals_data = [
            {'recipe': recipes[0], 'date': start_date, 'meal_type': 'breakfast', 'servings': 2},
            {'recipe': recipes[1], 'date': start_date, 'meal_type': 'lunch', 'servings': 4},
            {'recipe': recipes[2], 'date': start_date, 'meal_type': 'dinner', 'servings': 3},
            {'recipe': recipes[0], 'date': start_date + timedelta(days=1), 'meal_type': 'breakfast', 'servings': 2},
            {'recipe': recipes[2], 'date': start_date + timedelta(days=1), 'meal_type': 'dinner', 'servings': 3},
        ]
        
        for meal_data in meals_data:
            Meal.objects.create(
                meal_plan=meal_plan,
                **meal_data
            )
        
        print(f"Created meal plan: {meal_plan.name}")
    
    print("\nSample data creation completed!")
    print(f"Test user credentials: username='testuser', password='testpass123'")
    print(f"You can now test the API endpoints with this data.")


if __name__ == '__main__':
    create_sample_data()
