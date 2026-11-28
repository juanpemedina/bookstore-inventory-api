import re
from rest_framework import serializers
from .models import Book

class BookSerializer(serializers.ModelSerializer):
    isbn = serializers.CharField(max_length=17)

    class Meta:
        model = Book
        fields = "__all__"
        read_only_fields = ["selling_price_local"]

    def validate_cost_usd(self, value):
        if value <= 0:
            raise serializers.ValidationError("El costo en USD debe ser mayor a 0.")
        return value
    
    def validate_stock_quantity(self, value):
            if value < 0:
                raise serializers.ValidationError("El stock no puede ser negativo.")
            return value

    def validate_isbn(self, value):
        isbn = re.sub(r"[\s-]", "", value).upper()
        if not re.fullmatch(r"[0-9]{9}[0-9X]|[0-9]{13}", isbn):
            raise serializers.ValidationError("El ISBN debe tener 10 o 13 dígitos.")
        others = Book.objects.filter(isbn=isbn)
        if self.instance:
            others = others.exclude(pk=self.instance.pk)
        if others.exists():
            raise serializers.ValidationError("Ya existe un libro con ese ISBN.")
        return isbn

    # Al calcular precio, si la API de cambio falla, usar tasa por defecto 
    # Manejar errores apriopiados