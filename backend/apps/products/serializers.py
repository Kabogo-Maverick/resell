from rest_framework import serializers
from .models import Product, Category, Discount


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']


class DiscountSerializer(serializers.ModelSerializer):
    class Meta:
        model = Discount
        fields = ['id', 'percent', 'start', 'end']


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    discount = DiscountSerializer(read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'title', 'description', 'price', 'stock', 'featured',
            'image', 'category', 'discount', 'created_at',
            'on_sale', 'sale_price',
        ]
