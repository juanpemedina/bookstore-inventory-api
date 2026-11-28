from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response

from .models import Book
from .serializers import BookSerializer
from .services import calculate_price

class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer

    def _paginated(self, queryset):
        page = self.paginate_queryset(queryset)
        return self.get_paginated_response(self.get_serializer(page, many=True).data)

    @action(detail=False, methods=["get"], url_path="search")
    def search(self, request):
        category = request.query_params.get("category", "").strip()
        if not category:
            raise ValidationError({"category": "Este parámetro es obligatorio."})
        return self._paginated(self.get_queryset().filter(category__icontains=category))

    @action(detail=False, methods=["get"], url_path="low-stock")
    def low_stock(self, request):
        raw = request.query_params.get("threshold", "10")
        if not raw.isdecimal():
            raise ValidationError({"threshold": "Debe ser un entero mayor o igual a 0."})
        return self._paginated(self.get_queryset().filter(stock_quantity__lte=int(raw)))

    def perform_update(self, serializer):
        old_cost = serializer.instance.cost_usd
        book = serializer.save()
        if book.cost_usd != old_cost:
            book.selling_price_local = None
            book.save(update_fields=["selling_price_local"])

    @action(detail=True, methods=["post"], url_path="calculate-price")
    def calculate(self, request, pk=None):
        return Response(calculate_price(self.get_object()))