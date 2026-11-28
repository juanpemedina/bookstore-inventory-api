import logging
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
import requests
from django.conf import settings
from django.utils import timezone
from .exceptions import ExchangeRateUnavailable

logger = logging.getLogger(__name__)
MARGIN = Decimal("40") # MARGEN DE GANANCIA DE 40%

def money(value):
    return value.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)

def get_exchange_rate(currency):
    try:
        response = requests.get(settings.EXCHANGE_API_URL, timeout=4)
        response.raise_for_status()
        rate = Decimal(str(response.json()["rates"][currency]))
        if rate > 0:
            return rate, "api"
    except (requests.RequestException, ValueError, KeyError, TypeError, InvalidOperation):
        logger.warning("Falló la API de cambio", exc_info=True)
    try:
        rate = Decimal(settings.DEFAULT_EXCHANGE_RATE)
        if rate > 0:
            return rate, "default"
    except (InvalidOperation, TypeError):
        logger.error("Tasa por defecto inválida")
    raise ExchangeRateUnavailable()

def calculate_price(book):
    currency = settings.LOCAL_CURRENCY
    rate, source = get_exchange_rate(currency)
    cost_local = money(book.cost_usd * rate)
    book.selling_price_local = money(cost_local * (1 + MARGIN / 100))
    book.save(update_fields=["selling_price_local", "updated_at"])
    return {
        "book_id": book.id,
        "cost_usd": book.cost_usd,
        "exchange_rate": rate,
        "cost_local": cost_local,
        "margin_percentage": int(MARGIN),
        "selling_price_local": book.selling_price_local,
        "currency": currency,
        "calculation_timestamp": timezone.now(),
        "rate_source": source,
    }