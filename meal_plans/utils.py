import csv
from collections import defaultdict
from decimal import Decimal, ROUND_HALF_UP
from io import StringIO
from django.http import HttpResponse
from .models import MealPlan, Meal
from recipes.models import RecipeIngredient


class ShoppingListGenerator:
    """Utility class for generating shopping lists from meal plans"""
    
    def __init__(self, meal_plan):
        self.meal_plan = meal_plan
        self.ingredient_totals = defaultdict(lambda: defaultdict(Decimal))
        self.ingredient_notes = defaultdict(set)
    
    def generate_shopping_list(self):
        """
        Generate a shopping list by aggregating all ingredients from meals in the meal plan.
        Returns a dictionary with ingredient names as keys and aggregated quantities as values.
        """
        # Get all meals in the meal plan
        meals = self.meal_plan.meals.select_related('recipe').prefetch_related(
            'recipe__recipe_ingredients__ingredient'
        )
        
        # Process each meal
        for meal in meals:
            self._process_meal(meal)
        
        # Convert to final format
        shopping_list = []
        for ingredient_name, units_dict in self.ingredient_totals.items():
            for unit, total_quantity in units_dict.items():
                # Round to 2 decimal places
                rounded_quantity = total_quantity.quantize(
                    Decimal('0.01'), rounding=ROUND_HALF_UP
                )
                
                # Get notes for this ingredient
                notes = list(self.ingredient_notes[ingredient_name])
                notes_str = ', '.join(notes) if notes else ''
                
                shopping_list.append({
                    'ingredient': ingredient_name,
                    'quantity': float(rounded_quantity),
                    'unit': unit,
                    'notes': notes_str
                })
        
        # Sort by ingredient name
        shopping_list.sort(key=lambda x: x['ingredient'].lower())
        return shopping_list
    
    def _process_meal(self, meal):
        """Process a single meal and add its ingredients to the totals"""
        recipe = meal.recipe
        meal_servings = meal.servings
        recipe_servings = recipe.servings
        
        # Calculate scaling factor
        scaling_factor = Decimal(str(meal_servings)) / Decimal(str(recipe_servings))
        
        # Process each ingredient in the recipe
        for recipe_ingredient in recipe.recipe_ingredients.all():
            ingredient_name = recipe_ingredient.ingredient.name
            unit = recipe_ingredient.unit
            quantity = Decimal(str(recipe_ingredient.quantity))
            note = recipe_ingredient.note
            
            # Scale the quantity
            scaled_quantity = quantity * scaling_factor
            
            # Add to totals (group by unit)
            self.ingredient_totals[ingredient_name][unit] += scaled_quantity
            
            # Add notes if present
            if note:
                self.ingredient_notes[ingredient_name].add(note)
    
    def generate_csv(self):
        """Generate a CSV string of the shopping list"""
        shopping_list = self.generate_shopping_list()
        
        output = StringIO()
        writer = csv.writer(output)
        
        # Write header
        writer.writerow(['Ingredient', 'Quantity', 'Unit', 'Notes'])
        
        # Write data
        for item in shopping_list:
            writer.writerow([
                item['ingredient'],
                item['quantity'],
                item['unit'],
                item['notes']
            ])
        
        return output.getvalue()
    
    def get_csv_response(self, filename=None):
        """Generate an HTTP response with CSV content"""
        if not filename:
            filename = f"shopping_list_{self.meal_plan.name.replace(' ', '_')}.csv"
        
        csv_content = self.generate_csv()
        
        response = HttpResponse(csv_content, content_type='text/csv')
        response['Content-Disposition'] = f'attachment; filename="{filename}"'
        return response


def generate_shopping_list_for_meal_plan(meal_plan_id, user):
    """
    Convenience function to generate shopping list for a meal plan.
    Ensures the meal plan belongs to the user.
    """
    try:
        meal_plan = MealPlan.objects.get(id=meal_plan_id, user=user)
        generator = ShoppingListGenerator(meal_plan)
        return generator.generate_shopping_list()
    except MealPlan.DoesNotExist:
        raise ValueError("Meal plan not found or not owned by user")


def generate_shopping_list_for_multiple_meal_plans(meal_plan_ids, user):
    """
    Generate a combined shopping list for multiple meal plans.
    """
    meal_plans = MealPlan.objects.filter(id__in=meal_plan_ids, user=user)
    
    if not meal_plans.exists():
        raise ValueError("No valid meal plans found")
    
    # Create a temporary combined meal plan for processing
    combined_totals = defaultdict(lambda: defaultdict(Decimal))
    combined_notes = defaultdict(set)
    
    for meal_plan in meal_plans:
        generator = ShoppingListGenerator(meal_plan)
        shopping_list = generator.generate_shopping_list()
        
        # Combine the results
        for item in shopping_list:
            ingredient_name = item['ingredient']
            unit = item['unit']
            quantity = Decimal(str(item['quantity']))
            notes = item['notes']
            
            combined_totals[ingredient_name][unit] += quantity
            
            if notes:
                combined_notes[ingredient_name].update(notes.split(', '))
    
    # Convert to final format
    combined_shopping_list = []
    for ingredient_name, units_dict in combined_totals.items():
        for unit, total_quantity in units_dict.items():
            rounded_quantity = total_quantity.quantize(
                Decimal('0.01'), rounding=ROUND_HALF_UP
            )
            
            notes = list(combined_notes[ingredient_name])
            notes_str = ', '.join(notes) if notes else ''
            
            combined_shopping_list.append({
                'ingredient': ingredient_name,
                'quantity': float(rounded_quantity),
                'unit': unit,
                'notes': notes_str
            })
    
    combined_shopping_list.sort(key=lambda x: x['ingredient'].lower())
    return combined_shopping_list
