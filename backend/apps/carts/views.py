from rest_framework import viewsets, permissions
from .models import Cart
from .serializers import CartSerializer


class CartViewSet(viewsets.ModelViewSet):
    queryset = Cart.objects.all()
    serializer_class = CartSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # each user should only see their own cart
        return Cart.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        # reuse existing cart if present
        cart, created = Cart.objects.get_or_create(user=self.request.user)
        if created:
            serializer.save(user=self.request.user)
        else:
            # update existing with incoming data
            serializer.instance = cart
            serializer.save()
