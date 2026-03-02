from django.contrib import admin
from .models import Product, Category, Discount

admin.site.register(Category)
admin.site.register(Discount)
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('title','price','stock','featured')
