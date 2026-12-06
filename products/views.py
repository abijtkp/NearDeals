from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Product, Wishlist
from .serializers import ProductSerializer, RegisterSerializer, WishlistSerializer
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework import status

@api_view(['GET'])
def welcome(request):
    return Response({
        "message": "Welcome to NearDeals",
        "status": "success"
    })

@api_view(['GET'])
def product_list(request):
    products = Product.objects.filter(status='available')
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def product_detail(request, pk):
    product = get_object_or_404(Product, pk=pk, status='available')
    serializer = ProductSerializer(product)
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def product_create(request):
    serializer = ProductSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    serializer.save(owner=request.user, status='available')
    return Response(serializer.data)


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
        serializer.save()

        return Response(
            {
                "message" : "User registered successfully",
                "user" : serializer.data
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
