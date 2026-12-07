from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status
from .models import Product, Wishlist, CartItem, Order, OrderItem
from django.db import transaction
from decimal import Decimal
from .serializers import (
    ProductSerializer,
    RegisterSerializer,
    WishlistSerializer,
    CartItemSerializer,
    OrderSerializer,
)
from rest_framework_simplejwt.tokens import RefreshToken


@api_view(['GET'])
def product_list(request):
    products = Product.objects.filter(status='available', stock__gt=0)
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def product_detail(request, pk):
    product = get_object_or_404(Product, pk=pk, status='available', stock__gt=0)
    serializer = ProductSerializer(product)
    return Response(serializer.data)



@api_view(['POST'])
@permission_classes([IsAuthenticated])
def product_create(request):

    serializer = ProductSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    data = serializer.validated_data

    with transaction.atomic():

        existing_product = Product.objects.select_for_update().filter(
            owner=request.user,
            title__iexact=data['title'].strip(),
            description__iexact=data['description'].strip(),
            price=data['price'],
            location__iexact=data['location'].strip()
        ).first()

        if existing_product:
            existing_product.stock += data['stock']

            if existing_product.stock > 2147483647:
                return Response(
                    {"message": "Maximum stock limit exceeded."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            existing_product.status = 'available'

            existing_product.save(
                update_fields=['stock', 'status']
            )

            updated_serializer = ProductSerializer(existing_product)

            return Response(
                {
                    "message": "Existing product stock updated successfully.",
                    "status": "success",
                    "product": updated_serializer.data
                },
                status=status.HTTP_200_OK
            )

        new_product = serializer.save(
            owner=request.user,
            status='available'
        )

        return Response(
            {
                "message": "Product created successfully.",
                "status": "success",
                "product": ProductSerializer(new_product).data
            },
            status=status.HTTP_201_CREATED
        )



@api_view(['PUT', 'PATCH'])
@permission_classes([IsAuthenticated])
def product_update(request, pk):
    product = get_object_or_404(Product, pk=pk, owner=request.user)

    serializer = ProductSerializer(
        product, 
        data=request.data, 
        partial=request.method == 'PATCH'
        )
    
    serializer.is_valid(raise_exception=True)
    serializer.save()

    return Response(serializer.data)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def product_delete(request, pk):
    product = get_object_or_404(Product, pk=pk, owner=request.user)
    product.delete()
    return Response({
        "message" : "Product deleted successfully",
        "status" : "success"
    })

@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        user = serializer.save()

        refresh = RefreshToken.for_user(user)

        return Response(
            {
                "message": "User registered successfully",
                "user": serializer.data,
                "access": str(refresh.access_token),
                "refresh": str(refresh),
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_products(request):
    products = Product.objects.filter(owner=request.user)
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user(request):
    return Response({
        "id": request.user.id,
        "username": request.user.username,
        "email": request.user.email
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_product_detail(request, pk):
    product = get_object_or_404(
        Product,
        pk=pk,
        owner=request.user
    )

    serializer = ProductSerializer(product)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_wishlist(request, pk):
    product = get_object_or_404(
        Product,
        pk=pk,
        status='available'
    )

    wishlist_item, created = Wishlist.objects.get_or_create(
        user=request.user,
        product=product
    )

    if not created:
        return Response(
            {
                "message" : "Product already exists in your wishlist",
                "status" : "success"
            },

            status=status.HTTP_200_OK
        )

    serializer = WishlistSerializer(wishlist_item)

    return Response(
        {
            "message" : "Product added to wishlist successfully",
            "status" : "success",
            "wishlist" : serializer.data
        },
        status=status.HTTP_201_CREATED
    )


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_wishlist(request):
    wishlist_items = Wishlist.objects.filter(
        user=request.user
    ).select_related('product')

    serializer = WishlistSerializer(
        wishlist_items,
        many=True
    )

    return Response(serializer.data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_from_wishlist(request, pk):
    wishlist_item = get_object_or_404(
        Wishlist,
        pk=pk,
        user=request.user
    )

    wishlist_item.delete()

    return Response(
        {
            "message": "Product removed from wishlist successfully",
            "status": "success"
        },
        status=status.HTTP_200_OK
    )

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request, pk):
    product = get_object_or_404(
        Product,
        pk=pk,
        status='available'
    )

    if product.stock < 1:
        return Response(
            {
                "message" : "This producct is out of stock",
                "status" : "error"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    if product.owner_id == request.user.id:
        return Response(
            {
                "message": "You cannot add your own product to the cart.",
                "status": "error"
            },
            status=status.HTTP_400_BAD_REQUEST
        )
    

    cart_item, created = CartItem.objects.get_or_create(
        user=request.user,
        product=product
    )

    if not created:
        return Response(
            {
                "message": "Product already exists in your cart.",
                "status": "success"
            },
            status=status.HTTP_200_OK
        )

    serializer = CartItemSerializer(cart_item)

    return Response(
        {
            "message": "Product added to cart successfully.",
            "status": "success",
            "cart_item": serializer.data
        },
        status=status.HTTP_201_CREATED
    )

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def view_cart(request):
    cart_items = CartItem.objects.filter(
        user=request.user
    ).select_related('product')

    serializer = CartItemSerializer(
        cart_items,
        many=True
    )

    return Response(serializer.data)

@api_view(['PATCH'])
@permission_classes([IsAuthenticated])
def update_cart_quantity(request, pk):
    cart_item = get_object_or_404(
        CartItem,
        pk=pk,
        user=request.user
    )

    quantity = request.data.get('quantity')

    if quantity is None:
        return Response(
            {"message": "Quantity is required."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if not isinstance(quantity, int) or isinstance(quantity, bool) or quantity < 1:
        return Response(
            {"message": "Quantity must be an integer greater than 0."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if cart_item.product.status != 'available' or cart_item.product.stock < 1:
        return Response(
            {"message": "This product is currently out of stock."},
            status=status.HTTP_400_BAD_REQUEST
        )

    if quantity > cart_item.product.stock:
        return Response(
            {
                "message": f"Only {cart_item.product.stock} item(s) are available."
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    cart_item.quantity = quantity
    cart_item.save(update_fields=['quantity'])

    serializer = CartItemSerializer(cart_item)

    return Response(
        {
            "message": "Cart quantity updated successfully.",
            "status": "success",
            "cart_item": serializer.data
        },
        status=status.HTTP_200_OK
    )


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_from_cart(request, pk):
    cart_item = get_object_or_404(
        CartItem,
        pk=pk,
        user=request.user
    )

    cart_item.delete()

    return Response(
        {
            "message": "Product removed from cart successfully.",
            "status": "success"
        },
        status=status.HTTP_200_OK
    )



@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order(request):

    with transaction.atomic():

        cart_items = list(
            CartItem.objects.select_for_update().filter(
                user=request.user
            )
        )

        if not cart_items:
            return Response(
                {
                    "message": "Your cart is empty.",
                    "status": "error"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        product_ids = [item.product_id for item in cart_items]

        products = Product.objects.select_for_update().filter(
            id__in=product_ids
        ).order_by('id')

        product_map = {
            product.id: product for product in products
        }

        errors = []
        total_amount = Decimal('0.00')
        order_items = []

        for cart_item in cart_items:

            product = product_map.get(cart_item.product_id)

            if product is None:
                errors.append("A product in your cart no longer exists.")
                continue

            if product.status != 'available':
                errors.append(
                    f"{product.title} is currently unavailable."
                )
                continue

            if product.owner_id == request.user.id:
                errors.append(
                    f"You cannot purchase your own product: {product.title}."
                )
                continue

            if product.stock < cart_item.quantity:
                errors.append(
                    f"{product.title}: Only {product.stock} item(s) available."
                )
                continue



            subtotal = product.price * cart_item.quantity
            total_amount += subtotal

            order_items.append({
                'product': product,
                'quantity': cart_item.quantity,
                'price': product.price,
            })

        if errors:
            return Response(
                {
                    "message": "Unable to place order.",
                    "errors": errors,
                    "status": "error"
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        order = Order.objects.create(
            user=request.user,
            total_amount=total_amount
        )

        OrderItem.objects.bulk_create([
            OrderItem(
                order=order,
                product=item['product'],
                product_title=item['product'].title,
                price=item['price'],
                quantity=item['quantity']
            )
            for item in order_items
        ])

        for item in order_items:

            product = item['product']
            product.stock -= item['quantity']

            if product.stock == 0:
                product.status = 'sold'

            product.save(update_fields=['stock', 'status'])

        CartItem.objects.filter(
            user=request.user
        ).delete()

        serializer = OrderSerializer(order)

        return Response(
            {
                "message": "Order placed successfully.",
                "status": "success",
                "order": serializer.data
            },
            status=status.HTTP_201_CREATED
        )
