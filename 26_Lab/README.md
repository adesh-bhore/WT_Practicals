# Order Management System

Spring Boot application for Program 26.

## What This Project Implements

- Create Order REST API
- Order entity
- View all orders
- View order by ID
- Update order
- Delete order
- H2 in-memory database

## Prerequisites

- JDK 8 or later
- Maven 3.9 or later
- PowerShell, Postman, or VS Code REST Client

## Important Note

This project uses an in-memory H2 database.

- Data is available while the Spring Boot application is running
- When you stop the app and start it again, the inserted orders are cleared

## Run Commands

Open PowerShell inside the parent folder and run:

```powershell
cd 26_Lab
$env:JAVA_HOME="YOUR_JDK_PATH"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
mvn spring-boot:run
```

If `mvn` is not recognized on a system, use the Maven path installed on that laptop instead of `mvn`.

Example:

```powershell
cd 26_Lab
$env:JAVA_HOME="YOUR_JDK_PATH"
$env:Path="$env:JAVA_HOME\bin;$env:Path"
C:\path\to\maven\bin\mvn.cmd spring-boot:run
```

## URLs

- API Base URL: `http://localhost:8081/orders`
- H2 Console: `http://localhost:8081/h2-console`

## What You Should See

- Opening `http://localhost:8081/orders` directly in the browser will show raw JSON
- If no orders are inserted yet, it will show:

```json
[]
```

That means the API is working and the database is currently empty.

## H2 Console Login Details

Open `http://localhost:8081/h2-console` and enter:

- Driver Class: `org.h2.Driver`
- JDBC URL: `jdbc:h2:mem:ordersdb`
- User Name: `sa`
- Password: leave empty

Then click `Connect`.

## H2 SQL Check

After logging in, run:

```sql
SELECT * FROM ORDERS;
```

## PowerShell API Test Commands

### 1. Insert a New Order

```powershell
Invoke-RestMethod -Uri "http://localhost:8081/orders" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"customerName":"Asha","productName":"Laptop","quantity":1,"price":55000,"status":"CREATED"}'
```

### 2. View All Orders

```powershell
Invoke-RestMethod -Uri "http://localhost:8081/orders" -Method Get
```

### 3. View One Order by ID

```powershell
Invoke-RestMethod -Uri "http://localhost:8081/orders/1" -Method Get
```

### 4. Update an Order

```powershell
Invoke-RestMethod -Uri "http://localhost:8081/orders/1" `
  -Method Put `
  -ContentType "application/json" `
  -Body '{"customerName":"Asha","productName":"Laptop","quantity":2,"price":55000,"status":"UPDATED"}'
```

### 5. Delete an Order

```powershell
Invoke-RestMethod -Uri "http://localhost:8081/orders/1" -Method Delete
```

## Postman Details

### Create Order
- Method: `POST`
- URL: `http://localhost:8081/orders`
- Body type: `raw` -> `JSON`

```json
{
  "customerName": "Asha",
  "productName": "Laptop",
  "quantity": 1,
  "price": 55000,
  "status": "CREATED"
}
```

### Get All Orders
- Method: `GET`
- URL: `http://localhost:8081/orders`

### Get Order by ID
- Method: `GET`
- URL: `http://localhost:8081/orders/1`

### Update Order
- Method: `PUT`
- URL: `http://localhost:8081/orders/1`
- Body type: `raw` -> `JSON`

```json
{
  "customerName": "Asha",
  "productName": "Laptop",
  "quantity": 2,
  "price": 55000,
  "status": "UPDATED"
}
```

### Delete Order
- Method: `DELETE`
- URL: `http://localhost:8081/orders/1`

## VS Code REST Client

Use the file `order-api-test.http` in this folder.

## Quick Demo Flow

1. Run the application.
2. Open `http://localhost:8081/orders` and verify it shows `[]` initially.
3. Insert one order using PowerShell, Postman, or REST Client.
4. Open `http://localhost:8081/orders` again and verify the new order appears.
5. Open H2 Console and run `SELECT * FROM ORDERS;`.
