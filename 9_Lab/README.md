# Assignment No. 9: Product Inventory Management System

Spring Boot REST API for managing product inventory with MongoDB and Basic Authentication.

## Requirements Covered

- MongoDB connection configured in `src/main/resources/application.properties`
- Product document class with `@Document`
- `MongoRepository` interface
- Spring Security dependency added
- Basic Authentication implemented
- CRUD REST APIs implemented
- API access restricted by roles
- Postman/browser testing examples included

## Users

| Username | Password | Role | Access |
| --- | --- | --- | --- |
| `user` | `user123` | `USER` | View products only |
| `admin` | `admin123` | `ADMIN` | Full CRUD access |

## Run

Start MongoDB on `localhost:27017`, then run:

```bash
mvn spring-boot:run
```

Application URL:

```text
http://localhost:8089
```

## REST APIs

### Get all products

```http
GET /api/products
```

Allowed: `user`, `admin`

### Filter products by category

```http
GET /api/products?category=Electronics
```

Allowed: `user`, `admin`

### Get product by id

```http
GET /api/products/{id}
```

Allowed: `user`, `admin`

### Add product

```http
POST /api/products
Content-Type: application/json
```

Allowed: `admin`

```json
{
  "name": "Keyboard",
  "category": "Electronics",
  "price": 899.0,
  "quantity": 25,
  "description": "USB keyboard"
}
```

### Update product

```http
PUT /api/products/{id}
Content-Type: application/json
```

Allowed: `admin`

```json
{
  "name": "Wireless Keyboard",
  "category": "Electronics",
  "price": 1299.0,
  "quantity": 15,
  "description": "Bluetooth keyboard"
}
```

### Delete product

```http
DELETE /api/products/{id}
```

Allowed: `admin`

## Curl Tests

Create product:

```bash
curl -u admin:admin123 -H "Content-Type: application/json" -d "{\"name\":\"Keyboard\",\"category\":\"Electronics\",\"price\":899,\"quantity\":25,\"description\":\"USB keyboard\"}" http://localhost:8089/api/products
```

View products:

```bash
curl -u user:user123 http://localhost:8089/api/products
```

Restricted API example:

```bash
curl -u user:user123 http://localhost:8089/api/products/PRODUCT_ID
```

The restricted API should return `403 Forbidden` for the `user` role.
