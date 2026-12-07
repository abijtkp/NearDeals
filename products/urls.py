from django.urls import path
from .views import (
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
    add_to_cart, 
    view_cart, 
    update_cart_quantity,
    remove_from_cart,
    create_order,
    current_user,
)

urlpatterns = [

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

    path("cart/", view_cart, name="view_cart"),
    path("cart/add/<int:pk>/", add_to_cart, name="add_to_cart"),
    path("cart/update/<int:pk>/", update_cart_quantity, name="update_cart_quantity"),
    path("cart/remove/<int:pk>/", remove_from_cart, name="remove_from_cart"),

    path("orders/create/", create_order, name="create_order"),
    path("checkout/", create_order, name="checkout"),

    path('current-user/', current_user, name='current_user'),
]