import django_filters
from django.utils import timezone
from .models import MealPlan, Meal


class MealPlanFilter(django_filters.FilterSet):
    name = django_filters.CharFilter(lookup_expr='icontains')
    start_date_after = django_filters.DateFilter(field_name='start_date', lookup_expr='gte')
    start_date_before = django_filters.DateFilter(field_name='start_date', lookup_expr='lte')
    end_date_after = django_filters.DateFilter(field_name='end_date', lookup_expr='gte')
    end_date_before = django_filters.DateFilter(field_name='end_date', lookup_expr='lte')
    current_week = django_filters.BooleanFilter(method='filter_current_week')
    upcoming = django_filters.BooleanFilter(method='filter_upcoming')

    class Meta:
        model = MealPlan
        fields = ['name', 'start_date_after', 'start_date_before', 
                 'end_date_after', 'end_date_before']

    def filter_current_week(self, queryset, name, value):
        if value:
            today = timezone.now().date()
            start_of_week = today - timezone.timedelta(days=today.weekday())
            end_of_week = start_of_week + timezone.timedelta(days=6)
            return queryset.filter(
                start_date__lte=end_of_week,
                end_date__gte=start_of_week
            )
        return queryset

    def filter_upcoming(self, queryset, name, value):
        if value:
            today = timezone.now().date()
            return queryset.filter(start_date__gte=today)
        return queryset


class MealFilter(django_filters.FilterSet):
    date_after = django_filters.DateFilter(field_name='date', lookup_expr='gte')
    date_before = django_filters.DateFilter(field_name='date', lookup_expr='lte')
    recipe_title = django_filters.CharFilter(field_name='recipe__title', lookup_expr='icontains')

    class Meta:
        model = Meal
        fields = ['meal_type', 'date', 'date_after', 'date_before', 'recipe_title']
