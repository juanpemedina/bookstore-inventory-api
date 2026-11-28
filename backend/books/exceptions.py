import logging
from rest_framework.exceptions import APIException
from rest_framework.response import Response
from rest_framework.views import exception_handler

logger = logging.getLogger(__name__)

class ExchangeRateUnavailable(APIException):
    status_code = 503
    default_detail = "No hay una tasa de cambio disponible."

def api_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is None:
        logger.error("Error no controlado", exc_info=exc)
        return Response({"detail": "Error interno del servidor."}, status=500)
    return response