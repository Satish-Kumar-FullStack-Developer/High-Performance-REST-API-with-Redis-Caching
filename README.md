# High Performance REST API with Node.js and MongoDB

A production-ready, high-performance REST API designed for scalable web applications with enterprise-grade architecture, security best practices, and optimized database operations.

## 🎯 Key Features

### Performance Optimization
- **MongoDB Indexing**: Compound indexes on critical fields for optimized query performance
- **Request Compression**: Gzip compression for reduced payload sizes
- **Connection Pooling**: MongoDB connection pooling for resource efficiency
- **Pagination**: Efficient data retrieval with cursor-based pagination

### Security
- **JWT Authentication**: Secure token-based authentication with refresh tokens
- **Role-Based Access Control (RBAC)**: Admin and user roles with authorization middleware
- **Password Hashing**: bcryptjs for secure password storage
- **Helmet.js**: Security headers protection
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Request rate limiting to prevent abuse
- **Input Validation**: Joi schema validation for all inputs

### Architecture
- **Repository Pattern**: Clean separation between data access and business logic
- **Service Layer**: Centralized business logic with cache integration
- **Middleware Stack**: Comprehensive middleware for auth, errors, and logging
- **Modular Design**: Easily extendable and maintainable code structure
- **Error Handling**: Custom error classes with appropriate HTTP status codes

### Monitoring & Logging
- **Winston Logger**: Structured logging with multiple transports
- **Morgan HTTP Logger**: Request/response logging
- **Health Check Endpoint**: Monitor API availability
- **Error Tracking**: Comprehensive error logging

## 🏗️ Project Structure

```
src/
├── config/
│   ├── environment.js       # Configuration management
│   └── database.js          # MongoDB connection and setup
├── middleware/
│   ├── auth.js              # JWT authentication & authorization
│   ├── errorHandler.js      # Global error handling
│   └── cacheMiddleware.js   # Caching logic
├── services/
│   ├── authService.js       # Authentication business logic
│   ├── userService.js       # User business logic with caching
│   ├── productService.js    # Product business logic with caching
│   └── cacheService.js      # Unified cache management
├── repositories/
│   ├── userRepository.js    # User data access
│   └── productRepository.js # Product data access
├── controllers/
│   ├── authController.js    # Auth endpoints
│   ├── userController.js    # User endpoints
│   └── productController.js # Product endpoints
├── models/
│   ├── User.js              # User schema with indexes
│   └── Product.js           # Product schema with indexes
├── routes/
│   ├── authRoutes.js        # Auth routes
│   ├── userRoutes.js        # User routes
│   ├── productRoutes.js     # Product routes
│   └── index.js             # Route aggregator
├── utils/
│   ├── logger.js            # Winston logger setup
│   ├── validators.js        # Joi validation schemas
│   ├── errors.js            # Custom error classes
│   └── helpers.js           # Utility functions
├── constants/               # Application constants
└── index.js                 # Server entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB 7.0+
- Redis 7.0+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd high-performance-rest-api
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
NODE_ENV=development
PORT=3000

MONGODB_URI=mongodb://localhost:27017/high_performance_api
REDIS_HOST=localhost
REDIS_PORT=6379

JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRY=7d

CORS_ORIGIN=*
```

### Running the API

#### Local Development
```bash
npm run dev          # With hot reload
npm start            # Production mode
```

#### Docker Setup
```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop services
docker-compose down
```

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api/v1
```

### Authentication Endpoints

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "user"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "SecurePass123!"
}

Response:
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "eyJhbGc...",
    "refreshToken": "eyJhbGc..."
  }
}
```

#### Refresh Token
```http
POST /auth/refresh-token
Content-Type: application/json
Authorization: Bearer <refreshToken>

{
  "refreshToken": "eyJhbGc..."
}
```

#### Change Password
```http
POST /auth/change-password
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "oldPassword": "OldPass123!",
  "newPassword": "NewPass123!"
}
```

### User Endpoints

#### Get Current User
```http
GET /users/me
Authorization: Bearer <accessToken>
```

#### Get All Users (Admin only)
```http
GET /users?page=1&limit=10
Authorization: Bearer <accessToken>
```

#### Get User by ID
```http
GET /users/:userId
Authorization: Bearer <accessToken>
```

#### Search Users
```http
GET /users/search?query=john
Authorization: Bearer <accessToken>
```

#### Update User
```http
PUT /users/:userId
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

#### Delete User
```http
DELETE /users/:userId
Authorization: Bearer <accessToken>
```

### Product Endpoints

#### Create Product (Admin only)
```http
POST /products
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "name": "Product Name",
  "description": "Product description",
  "price": 99.99,
  "category": "Electronics",
  "stock": 100,
  "sku": "SKU-001"
}
```

#### Get All Products
```http
GET /products?page=1&limit=10&category=Electronics
```

#### Get Product by ID
```http
GET /products/:productId
```

#### Search Products
```http
GET /products/search/results?query=laptop&page=1&limit=10
```

#### Get Products by Category
```http
GET /products/category/Electronics?page=1&limit=10
```

#### Get All Categories
```http
GET /products/categories/list
```

#### Get Top-Rated Products
```http
GET /products/trending/top-rated?limit=10
```

#### Get Low Stock Products (Admin only)
```http
GET /products/inventory/low-stock?threshold=10
Authorization: Bearer <accessToken>
```

#### Update Product (Admin only)
```http
PUT /products/:productId
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "price": 89.99,
  "stock": 150
}
```

#### Update Stock (Admin only)
```http
PATCH /products/:productId/stock
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "quantity": 10  # Positive to increase, negative to decrease
}
```

#### Delete Product (Admin only)
```http
DELETE /products/:productId
Authorization: Bearer <accessToken>
```

## 🔒 Security Features

### Authentication & Authorization
- JWT-based authentication with access and refresh tokens
- Role-based access control (RBAC)
- Token expiration and refresh mechanism
- Password strength requirements

### Data Protection
- bcryptjs password hashing with configurable salt rounds
- Input validation with Joi schemas
- SQL/NoSQL injection prevention
- XSS protection via Helmet.js

### API Security
- Rate limiting to prevent brute force attacks
- CORS configuration
- Security headers (HSTS, CSP, etc.)
- Request timeout handling

## ⚡ Performance Optimizations

### Caching Strategy
- **HTTP GET caching**: Automatic response caching for GET requests
- **Service-level caching**: Strategic caching in business logic
- **Cache invalidation**: Automatic cache clearing on data mutations
- **TTL management**: Configurable cache expiration times

### Database Optimization
- **Compound indexes**: Multi-field indexes for complex queries
- **Text indexes**: Full-text search capability for products
- **Field selection**: Projections to retrieve only needed fields
- **Connection pooling**: Optimized MongoDB connection management

### Response Optimization
- **Gzip compression**: Automatic response compression
- **Pagination**: Efficient data retrieval with limits
- **Partial responses**: Selective field returning

## 🧪 Testing

```bash
npm test                    # Run all tests
npm test -- --coverage     # Generate coverage report
npm run lint               # Run ESLint
```

## 📊 Monitoring

### Health Check
```http
GET /health
```

### API Documentation
```http
GET /api/docs
```

### Logs Location
```
logs/
├── error.log      # Error logs
└── combined.log   # All logs
```

## 🔧 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| NODE_ENV | development | Environment |
| PORT | 3000 | Server port |
| MONGODB_URI | mongodb://localhost:27017/... | MongoDB connection string |
| REDIS_HOST | localhost | Redis host |
| REDIS_PORT | 6379 | Redis port |
| CACHE_TTL | 3600 | Cache expiration time (seconds) |
| JWT_SECRET | - | JWT signing secret (change in production) |
| JWT_EXPIRY | 7d | JWT expiration time |
| API_RATE_LIMIT | 100 | Rate limit per window |
| CORS_ORIGIN | * | CORS allowed origin |

## 🚀 Performance Benchmarks

Expected performance with proper indexing and caching:

- **Product listing**: ~50ms (cached), ~150ms (first load)
- **User search**: ~30ms (cached), ~100ms (first load)
- **Authentication**: ~200ms
- **Concurrent requests**: 1000+ RPS with MongoDB + Redis

## 📦 Production Deployment

### Docker Production Build
```bash
docker build -t high-performance-api:latest .
docker run -d \
  -e NODE_ENV=production \
  -e MONGODB_URI=mongodb://mongo:27017/api \
  -e REDIS_HOST=redis \
  -p 3000:3000 \
  high-performance-api:latest
```

### Environment Setup
1. Generate strong JWT secrets
2. Setup MongoDB with replication for high availability
3. Configure Redis persistence
4. Enable rate limiting for production
5. Setup proper logging and monitoring
6. Configure CORS for specific domains

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Best Practices](https://docs.mongodb.com/manual/)
- [Redis Caching Patterns](https://redis.io/topics/patterns)
- [JWT Authentication](https://jwt.io/)
- [API Security](https://cheatsheetseries.owasp.org/cheatsheets/REST_API_Security_Cheat_Sheet.html)

## 📞 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ for high-performance applications**
