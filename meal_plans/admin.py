from django.contrib import admin
from .models import MealPlan, Meal


class MealInline(admin.TabularInline):
    model = Meal
    extra = 1


@admin.register(MealPlan)
class MealPlanAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'start_date', 'end_date', 'created_at']
    list_filter = ['user', 'start_date', 'created_at']
    search_fields = ['name']
    inlines = [MealInline]


@admin.register(Meal)
class MealAdmin(admin.ModelAdmin):
    list_display = ['recipe', 'meal_plan', 'date', 'meal_type', 'servings']
    list_filter = ['meal_type', 'date', 'meal_plan__user']
    search_fields = ['recipe__title', 'meal_plan__name']
