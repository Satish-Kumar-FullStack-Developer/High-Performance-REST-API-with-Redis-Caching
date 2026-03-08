# API Testing Guide

## Base URL
```
http://localhost:3000/api/v1
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "user"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "createdAt": "2024-03-08T10:00:00.000Z"
  }
}
```

---

### Login
**POST** `/auth/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Refresh Token
**POST** `/auth/refresh-token`

**Headers:**
```
Authorization: Bearer <refreshToken>
```

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

### Change Password
**POST** `/auth/change-password`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Request:**
```json
{
  "oldPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

### Logout
**POST** `/auth/logout`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## User Endpoints

### Get Current User
**GET** `/users/me`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "lastLogin": "2024-03-08T10:00:00.000Z",
    "loginCount": 5
  }
}
```

---

### Get All Users
**GET** `/users?page=1&limit=10`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

### Get User by ID
**GET** `/users/:userId`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

---

### Search Users
**GET** `/users/search?query=john`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  ]
}
```

---

### Update User
**PUT** `/users/:userId`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Request:**
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "user"
  }
}
```

---

### Delete User
**DELETE** `/users/:userId`

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### Get User Statistics
**GET** `/users/stats`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalUsers": 150,
    "timestamp": "2024-03-08T10:00:00.000Z"
  }
}
```

---

## Product Endpoints

### Create Product
**POST** `/products`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Request:**
```json
{
  "name": "MacBook Pro",
  "description": "High-performance laptop for professionals",
  "price": 1999.99,
  "category": "Electronics",
  "stock": 50,
  "sku": "MBPRO-2024-01"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "name": "MacBook Pro",
    "price": 1999.99,
    "category": "Electronics",
    "stock": 50,
    "stockStatus": "In Stock",
    "rating": 0,
    "reviewCount": 0,
    "createdAt": "2024-03-08T10:00:00.000Z"
  }
}
```

---

### Get All Products
**GET** `/products?page=1&limit=10&category=Electronics`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439012",
      "name": "MacBook Pro",
      "price": 1999.99,
      "category": "Electronics",
      "stock": 50,
      "stockStatus": "In Stock",
      "rating": 4.5,
      "reviewCount": 120
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 250,
    "pages": 25
  }
}
```

---

### Get Product by ID
**GET** `/products/:productId`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "name": "MacBook Pro",
    "description": "High-performance laptop",
    "price": 1999.99,
    "category": "Electronics",
    "stock": 50,
    "sku": "MBPRO-2024-01",
    "rating": 4.5,
    "reviewCount": 120,
    "stockStatus": "In Stock",
    "discountEligible": true
  }
}
```

---

### Search Products
**GET** `/products/search/results?query=laptop&page=1&limit=10`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439012",
      "name": "MacBook Pro",
      "price": 1999.99,
      "category": "Electronics"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

---

### Get Products by Category
**GET** `/products/category/Electronics?page=1&limit=10`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439012",
      "name": "MacBook Pro",
      "price": 1999.99,
      "rating": 4.5,
      "stock": 50
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 85,
    "pages": 9
  }
}
```

---

### Get Categories
**GET** `/products/categories/list`

**Response (200):**
```json
{
  "success": true,
  "data": [
    "Electronics",
    "Clothing",
    "Books",
    "Home & Garden"
  ]
}
```

---

### Get Top-Rated Products
**GET** `/products/trending/top-rated?limit=10`

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439012",
      "name": "MacBook Pro",
      "price": 1999.99,
      "rating": 4.8,
      "reviewCount": 500
    }
  ]
}
```

---

### Get Low Stock Products
**GET** `/products/inventory/low-stock?threshold=10`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "507f1f77bcf86cd799439013",
      "name": "Product Name",
      "stock": 5,
      "stockStatus": "Low Stock"
    }
  ]
}
```

---

### Update Product
**PUT** `/products/:productId`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Request:**
```json
{
  "price": 1799.99,
  "stock": 100,
  "rating": 4.5
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "name": "MacBook Pro",
    "price": 1799.99,
    "stock": 100,
    "rating": 4.5
  }
}
```

---

### Update Product Stock
**PATCH** `/products/:productId/stock`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Request:**
```json
{
  "quantity": 10
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Stock updated successfully",
  "data": {
    "id": "507f1f77bcf86cd799439012",
    "stock": 110,
    "stockStatus": "In Stock"
  }
}
```

---

### Delete Product
**DELETE** `/products/:productId`

**Headers:**
```
Authorization: Bearer <accessToken> (Admin required)
```

**Response (200):**
```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token provided"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error"
}
```

---

## Caching Headers

Responses include cache information in headers:
```
X-Cache: HIT          # Retrieved from cache
X-Cache: MISS         # Retrieved from database
```

---

## Rate Limits

API implements rate limiting: **100 requests per 15 minutes**

Look for these headers in responses:
```
RateLimit-Limit: 100
RateLimit-Remaining: 95
RateLimit-Reset: 1709863200
```

---

## Testing with curl

### Register user:
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "role": "user"
  }'
```

### Login:
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

### Get current user:
```bash
curl -X GET http://localhost:3000/api/v1/users/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get all products:
```bash
curl http://localhost:3000/api/v1/products
```

### Search products:
```bash
curl "http://localhost:3000/api/v1/products/search/results?query=laptop"
```

---

**Note:** Replace `YOUR_TOKEN_HERE` with the actual JWT token received from login response.
