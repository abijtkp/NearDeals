from django.urls import path
from .views import (
    welcome,
    product_list,
    product_detail,
    product_create,
    product_update,
    product_delete
)

urlpatterns = [
    path("welcome/", welcome, name="welcome"),
    path("products/", product_list, name='product_list'),
    path("products/<int:pk>/", product_detail, name="product_detail"),
    path("products/create/", product_create, name="product_create"),
    path("products/<int:pk>/update", product_update, name="product_update"),
    path("products/<int:pk>/delete", product_delete, name="product_delete"),
]