from django.db import models
from django.contrib.auth.models import User
from recipes.models import Recipe


class MealPlan(models.Model):
    """Weekly meal plans for users"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='meal_plans')
    name = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-start_date']

    def __str__(self):
        return f"{self.name} ({self.start_date} to {self.end_date})"


class Meal(models.Model):
    """Individual meals within a meal plan"""
    MEAL_TYPE_CHOICES = [
        ('breakfast', 'Breakfast'),
        ('lunch', 'Lunch'),
        ('dinner', 'Dinner'),
        ('snack', 'Snack'),
    ]

    meal_plan = models.ForeignKey(MealPlan, on_delete=models.CASCADE, related_name='meals')
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE, related_name='meals')
    date = models.DateField()
    meal_type = models.CharField(max_length=10, choices=MEAL_TYPE_CHOICES)
    servings = models.PositiveIntegerField(default=1, help_text="Number of servings for this meal")

    class Meta:
        unique_together = ['meal_plan', 'date', 'meal_type']
        ordering = ['date', 'meal_type']

    def __str__(self):
        return f"{self.recipe.title} - {self.get_meal_type_display()} on {self.date}"
