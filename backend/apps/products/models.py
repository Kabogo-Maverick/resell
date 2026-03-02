from django.db import models
from django.utils import timezone


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)

    def __str__(self):
        return self.name


class Discount(models.Model):
    percent = models.PositiveSmallIntegerField()
    start = models.DateField()
    end = models.DateField()

    def __str__(self):
        return f"{self.percent}% ({self.start} - {self.end})"


class Product(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.PositiveIntegerField(default=0)
    featured = models.BooleanField(default=False)
    image = models.ImageField(upload_to='products/', null=True, blank=True)
    discount = models.ForeignKey(Discount, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

    @property
    def on_sale(self):
        if self.discount and self.discount.start <= timezone.now().date() <= self.discount.end:
            return True
        return False

    @property
    def sale_price(self):
        if self.on_sale:
            return self.price * (1 - self.discount.percent / 100)
        return self.price
