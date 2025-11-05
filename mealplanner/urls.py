"""
URL configuration for mealplanner project.
"""
from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse
from django.shortcuts import redirect

def home_view(request):
    """Simple home page that redirects to API or shows available endpoints"""
    if request.user.is_authenticated:
        return redirect('/admin/')
    else:
        return HttpResponse("""
        <h1>MealPlanner API</h1>
        <p>Welcome to the MealPlanner API!</p>
        <ul>
            <li><a href="/api/">API Root</a></li>
            <li><a href="/admin/">Admin Panel</a></li>
            <li><a href="/accounts/login/">Login</a></li>
        </ul>
        """)

urlpatterns = [
    path('', home_view, name='home'),
    path('admin/', admin.site.urls),
    path('accounts/', include('django.contrib.auth.urls')),
    path('api/auth/', include('rest_framework.urls')),
    path('api/', include('recipes.urls')),
    path('api/', include('meal_plans.urls')),
]
