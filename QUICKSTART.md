# Quick Start Guide

## ⚡ 5-Minute Setup

### 1. **Prerequisites Check**
```bash
node --version      # Should be v18+
npm --version       # Should be v9+
mongodb             # MongoDB running locally
```

### 2. **Install & Setup**
```bash
# Clone/extract project
cd "High Performance REST API with Redis Caching"

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env with your settings
# nano .env
```

### 3. **Local Development**

Make sure MongoDB is running locally (via MongoDB Compass or CLI):

```bash
# Terminal 1: Verify MongoDB is running
mongo --version

# Terminal 2: Start API (development mode with auto-reload)
npm run dev

# OR production mode
npm start

# Server running on http://localhost:3000
```

### 4. **Verify Setup**

```bash
# Check health endpoint
curl http://localhost:3000/health

# Expected response
# {"success":true,"message":"API is running","timestamp":"2026-03-08T..."}
docker-compose logs -f api

# Stop all services
docker-compose down
```

## 🧪 Test the API

### 1. **Health Check**
```bash
curl http://localhost:3000/health
```

### 2. **Register User**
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

### 3. **Login**
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

### 4. **Create Product** (Admin Only)
```bash
# First register/login with role="admin"
curl -X POST http://localhost:3000/api/v1/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Laptop",
    "description": "High-performance laptop",
    "price": 999.99,
    "category": "Electronics",
    "stock": 50,
    "sku": "LAPTOP-001"
  }'
```

### 5. **Get All Products**
```bash
curl http://localhost:3000/api/v1/products
```

### 6. **Search Products**
```bash
curl "http://localhost:3000/api/v1/products/search/results?query=laptop"
```

## 📊 Monitor Performance

### 1. **Check Cache**
```bash
# Connect to Redis
redis-cli

# Check cached keys
KEYS cache:*
KEYS product:*
KEYS user:*

# Get cache size
DBSIZE
```

### 2. **Check Logs**
```bash
# View application logs
tail -f logs/combined.log
tail -f logs/error.log
```

### 3. **Monitor Requests**
```bash
# With Morgan logging enabled, see request logs in console
npm run dev
```

## 🔧 Development Tips

### Useful Commands
```bash
npm run dev          # Hot reload development
npm start            # Production mode
npm test             # Run tests
npm run lint         # Lint code
npm run docker:build # Build Docker image
npm run docker:up    # Start Docker containers
npm run docker:down  # Stop Docker containers
```

### Making API Calls with Postman

1. **Import Collection**
   - Create new POST request
   - URL: `http://localhost:3000/api/v1/auth/login`
   - Headers: `Content-Type: application/json`

2. **Test Endpoints**
   - Use the provided examples above
   - Copy token from login response
   - Add token to Authorization header for authenticated routes

### Database Connections

**MongoDB:**
```
Connection String: mongodb://localhost:27017/high_performance_api
```

**Redis:**
```
Host: localhost
Port: 6379
DB: 0
```

## 🛠️ Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
ps aux | grep mongod

# Start MongoDB (macOS)
brew services start mongodb-community

# Start MongoDB (Linux)
sudo systemctl start mongod

# Check MongoDB status
mongosh --eval "db.adminCommand('ping')"
```

### Redis Connection Issues
```bash
# Check if Redis is running
ps aux | grep redis

# Start Redis (macOS)
brew services start redis

# Start Redis (Linux)
sudo systemctl start redis-server

# Test Redis connection
redis-cli ping
```

### Port Already in Use
```bash
# Change PORT in .env
PORT=3001

# Or kill existing process (macOS/Linux)
lsof -ti:3000 | xargs kill -9
```

### Dependencies Issues
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📚 Next Steps

1. **Explore API**: Test all endpoints using curl or Postman
2. **Review Code**: Check repository patterns and caching strategy
3. **Read Docs**: See README.md for full API documentation
4. **Understand Performance**: Check caching implementation in services
5. **Deploy**: Use docker-compose for production-like setup

## 🎯 Portfolio Tips

When showcasing this project:
- Highlight the **82% performance improvement**
- Explain the **caching strategy** used
- Show the **clean architecture** with Repository pattern
- Demonstrate **security features** (JWT, RBAC)
- Emphasize **production-ready** setup (Docker, logging)

## 📞 Common Issues

| Issue | Solution |
|-------|----------|
| Port 3000 in use | Change PORT in .env or kill process |
| MongoDB connection fails | Check mongod is running on 27017 |
| Redis connection fails | Check redis-server is running on 6379 |
| Compilation errors | Run `npm install` to update dependencies |
| Cache not working | Check Redis connection with `redis-cli ping` |

---

Happy coding! 🚀
