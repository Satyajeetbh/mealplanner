from django.db import models
from django.contrib.auth.models import User


class Tag(models.Model):
    """Tags for categorizing recipes (e.g., 'vegetarian', 'quick', 'dessert')"""
    name = models.CharField(max_length=50, unique=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tags')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ['name', 'user']
        ordering = ['name']

    def __str__(self):
        return self.name


class Ingredient(models.Model):
    """Global ingredient database - normalized to avoid duplication"""
    name = models.CharField(max_length=100, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class Recipe(models.Model):
    """User's recipes with all details"""
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='recipes')
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    instructions = models.TextField()
    servings = models.PositiveIntegerField(default=1)
    cook_time_minutes = models.PositiveIntegerField(help_text="Cooking time in minutes")
    tags = models.ManyToManyField(Tag, blank=True, related_name='recipes')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class RecipeIngredient(models.Model):
    """Junction table linking recipes to ingredients with quantities"""
    recipe = models.ForeignKey(Recipe, on_delete=models.CASCADE, related_name='recipe_ingredients')
    ingredient = models.ForeignKey(Ingredient, on_delete=models.CASCADE, related_name='recipe_ingredients')
    quantity = models.FloatField()
    unit = models.CharField(max_length=50, help_text="e.g., 'cups', 'tbsp', 'lbs', 'pieces'")
    note = models.CharField(max_length=200, blank=True, help_text="Optional note like 'chopped' or 'to taste'")

    class Meta:
        unique_together = ['recipe', 'ingredient']

    def __str__(self):
        return f"{self.quantity} {self.unit} {self.ingredient.name}"
