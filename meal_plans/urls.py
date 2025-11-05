from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'meal-plans', views.MealPlanViewSet, basename='mealplan')
router.register(r'meals', views.MealViewSet, basename='meal')

urlpatterns = [
    # Include router URLs
    path('', include(router.urls)),
]
