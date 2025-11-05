import django_filters
from .models import Recipe, Tag


class RecipeFilter(django_filters.FilterSet):
    title = django_filters.CharFilter(lookup_expr='icontains')
    description = django_filters.CharFilter(lookup_expr='icontains')
    cook_time_max = django_filters.NumberFilter(field_name='cook_time_minutes', lookup_expr='lte')
    cook_time_min = django_filters.NumberFilter(field_name='cook_time_minutes', lookup_expr='gte')
    servings_min = django_filters.NumberFilter(field_name='servings', lookup_expr='gte')
    servings_max = django_filters.NumberFilter(field_name='servings', lookup_expr='lte')
    tags = django_filters.ModelMultipleChoiceFilter(
        queryset=Tag.objects.all(),
        field_name='tags__name',
        to_field_name='name'
    )

    class Meta:
        model = Recipe
        fields = ['title', 'description', 'cook_time_max', 'cook_time_min', 
                 'servings_min', 'servings_max', 'tags']
