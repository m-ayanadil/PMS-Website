from django.urls import path
from . import views


urlpatterns = [
    path('properties/', views.PropertyList , name='property-list' ),
    path('properties/create/', views.PropertyCreate , name='property-create' ),
    path('properties/<int:id>/' , views.PropertyDetail , name='property-detail'),
    path('properties/update/<int:id>/' , views.PropertyUpdate , name='property-update'),
    path('properties/delete/<int:id>/' , views.PropertyDelete , name='property-delete'),
]