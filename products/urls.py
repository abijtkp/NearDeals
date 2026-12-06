from django.urls import path
from .views import (
    welcome,
    register,
    product_list,
    product_detail,
    product_create,
    product_update,
    product_delete, 
    my_products,
    my_product_detail,
    add_to_wishlist,
    view_wishlist,
    remove_from_wishlist,
)

urlpatterns = [
    path("welcome/", welcome, name="welcome"),

    path("register/", register, name="register"),

    path("products/", product_list, name='product_list'),
    path("products/<int:pk>/", product_detail, name="product_detail"),
    path("products/create/", product_create, name="product_create"),
    path("products/<int:pk>/update/", product_update, name="product_update"),
    path("products/<int:pk>/delete/", product_delete, name="product_delete"),

    path("my-products/", my_products, name="my_products"),
    path("my-products/<int:pk>/", my_product_detail, name="my_product_detail"),

    path("wishlist/", view_wishlist, name="view_wishlist"),
    path("wishlist/add/<int:pk>/", add_to_wishlist, name="add_to_wishlist"),
    path("wishlist/remove/<int:pk>/", remove_from_wishlist, name="remove_from_wishlist"),
]