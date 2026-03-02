from rest_framework import serializers
from .models import Address, Order, OrderItem


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = ['id', 'line1', 'line2', 'city', 'postal_code', 'country']


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'quantity', 'price']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)
    address = AddressSerializer()

    class Meta:
        model = Order
        fields = ['id', 'user', 'address', 'payment_method', 'total', 'status', 'created_at', 'items']
        read_only_fields = ['user', 'status', 'total', 'created_at']

    def create(self, validated_data):
        address_data = validated_data.pop('address')
        items_data = validated_data.pop('items')
        address = Address.objects.create(user=self.context['request'].user, **address_data)
        order = Order.objects.create(user=self.context['request'].user, address=address, **validated_data)
        total = 0
        for item in items_data:
            price = item.get('price', 0)
            quantity = item.get('quantity', 0)
            total += price * quantity
            OrderItem.objects.create(order=order, **item)
        order.total = total
        order.save()
        return order
