# Bookstore Inventory API

Sistema de gestión de inventario para una cadena de librerías: una API REST en Django y una interfaz web (SPA) en React. Calcula el precio de venta sugerido de cada libro usando la tasa de cambio actual.

## Contenido

- [Tecnologías](#tecnologías)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Backend](#backend)
- [Ejemplos de uso de los endpoints](#ejemplos-de-uso-de-los-endpoints)
- [Frontend](#frontend)
- [Postman](#postman)

## Tecnologías

| Parte | Tecnologías |
| --- | --- |
| Backend | Python, Django 6.1, Django REST Framework, django-cors-headers, requests, SQLite |
| Frontend | React 19, TypeScript, Vite, TanStack Query, React Router, React Hook Form, Zod, Axios, Sonner |

## Estructura

```text
bookstore-inventory-api/
├── backend/
│   ├── books/          modelo, serializer, vistas, servicios, paginación y errores
│   ├── config/         configuración de Django
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   └── src/
│       ├── api/            cliente HTTP y llamadas a la API
│       ├── components/     componentes reutilizables
│       └── features/books/ páginas, componentes, hooks y validaciones de libros
└── postman/            colección de Postman
```

## Requisitos previos

- Python 3.12 o superior (desarrollado con 3.13)
- Node.js 22.13 o superior, con npm
- Git
- Conexión a internet para instalar dependencias y consultar la tasa de cambio

## Instalación y ejecución

Clona el repositorio:

```bash
git clone https://github.com/juanpemedina/bookstore-inventory-api.git
cd bookstore-inventory-api
```

Backend y frontend se ejecutan a la vez, cada uno en su propia terminal.

### 1. Backend (t1)

Windows (PowerShell):

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Linux o macOS:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

La API queda en `http://localhost:8000`.

### 2. Frontend (t2)

Desde la raíz del repositorio:

```bash
cd frontend
npm install
npm run dev
```

La interfaz queda en `http://localhost:5173`.


## Backend

### Configuración

En `backend/config/settings.py`:

| Ajuste | Valor actual | Uso |
| --- | --- | --- |
| `LOCAL_CURRENCY` | `VES` | Moneda local del cálculo |
| `DEFAULT_EXCHANGE_RATE` | `928.55` | Tasa de respaldo |
| `EXCHANGE_API_URL` | `https://api.exchangerate-api.com/v4/latest/USD` | Fuente de la tasa |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:5173` | Origen del frontend |

### Endpoints

Las rutas no llevan barra final.

| Método | Ruta | Descripción | Éxito |
| --- | --- | --- | --- |
| POST | `/books` | Crear un libro | 201 |
| GET | `/books` | Listar libros (paginado) | 200 |
| GET | `/books/{id}` | Obtener un libro | 200 |
| PUT | `/books/{id}` | Actualizar un libro (todos los campos obligatorios) | 200 |
| DELETE | `/books/{id}` | Eliminar un libro | 204 |
| GET | `/books/search?category={texto}` | Buscar por categoría | 200 |
| GET | `/books/low-stock?threshold=10` | Libros con stock menor o igual al umbral por defecto 10 | 200 |
| POST | `/books/{id}/calculate-price` | Calcular y guardar el precio de venta | 200 |

Los listados aceptan `page` y `page_size`.

### Errores

| Código | Cuándo ocurre |
| --- | --- |
| 400 | Datos inválidos, ISBN duplicado o parámetro de búsqueda incorrecto |
| 404 | El libro o la página no existen |
| 500 | Error inesperado del servidor |
| 503 | La API de cambio falla y no hay una tasa por defecto válida |

## Ejemplos de uso de los endpoints
### Crear un libro

```bash
curl -X POST http://localhost:8000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "El Quijote",
    "author": "Miguel de Cervantes",
    "isbn": "978-84-376-0494-7",
    "cost_usd": 15.99,
    "stock_quantity": 25,
    "category": "Literatura Clásica",
    "supplier_country": "ES"
  }'
```

Respuesta `201`:

```json
{
  "id": 1,
  "isbn": "9788437604947",
  "title": "El Quijote",
  "author": "Miguel de Cervantes",
  "cost_usd": 15.99,
  "selling_price_local": null,
  "stock_quantity": 25,
  "category": "Literatura Clásica",
  "supplier_country": "ES",
  "created_at": "2026-01-15T10:30:00Z",
  "updated_at": "2026-01-15T10:30:00Z"
}
```

### Listar, obtener y buscar

```bash
curl "http://localhost:8000/books?page=1&page_size=10"
curl http://localhost:8000/books/1
curl "http://localhost:8000/books/search?category=Literatura"
curl "http://localhost:8000/books/low-stock?threshold=10"
```

Los listados responden con este formato:

```json
{
  "count": 1,
  "next": null,
  "previous": null,
  "results": [contiene los libros]
}
```

### Actualizar

```bash
curl -X PUT http://localhost:8000/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "El Quijote",
    "author": "Miguel de Cervantes",
    "isbn": "9788437604947",
    "cost_usd": 17.50,
    "stock_quantity": 8,
    "category": "Literatura Clásica",
    "supplier_country": "ES"
  }'
```

### Calcular el precio de venta

```bash
curl -X POST http://localhost:8000/books/1/calculate-price
```

Respuesta `200` (ejemplo con un costo de 15.99; la tasa varía):

```json
{
  "book_id": 1,
  "cost_usd": 15.99,
  "exchange_rate": 928.55,
  "cost_local": 14847.51,
  "margin_percentage": 40,
  "selling_price_local": 20786.51,
  "currency": "VES",
  "calculation_timestamp": "2026-01-15T10:30:00Z",
  "rate_source": "api"
}
```

### Eliminar

```bash
curl -X DELETE http://localhost:8000/books/1
```

## Frontend
### Rutas

| Ruta | Pantalla |
| --- | --- |
| `/` | Inventario y filtros |
| `/books/new` | Crear libro |
| `/books/:id` | Detalle y cálculo de precio |
| `/books/:id/edit` | Editar libro |

### Scripts

Dentro de `frontend/`:

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Revisión de tipos y compilación en `dist/` |