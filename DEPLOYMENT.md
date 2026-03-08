# Production Deployment Guide

## 🚀 Deployment Checklist

### Pre-Deployment
- [ ] All tests passing
- [ ] Code reviewed
- [ ] Environment variables configured
- [ ] Database migrations completed
- [ ] Security audit passed
- [ ] Performance targets met

### Security
- [ ] JWT secrets are strong and unique
- [ ] HTTPS/TLS enabled
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Database credentials from secrets manager
- [ ] No hardcoded secrets in code

## 📋 Environment Configuration

### Production .env
```env
NODE_ENV=production
PORT=3000

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/high_performance_api?retryWrites=true&w=majority
DB_NAME=high_performance_api

# Redis
REDIS_HOST=redis-prod.example.com
REDIS_PORT=6379
REDIS_PASSWORD=your_secure_redis_password
REDIS_DB=0
CACHE_TTL=3600

# JWT
JWT_SECRET=your_very_long_secure_random_string_generate_with_openssl_rand_or_similar
JWT_EXPIRY=7d
REFRESH_TOKEN_SECRET=another_very_long_secure_random_string
REFRESH_TOKEN_EXPIRY=30d

# API
API_RATE_LIMIT=150
API_RATE_WINDOW=15

# Logging
LOG_LEVEL=info
LOG_FORMAT=combined

# CORS
CORS_ORIGIN=https://yourdomain.com,https://app.yourdomain.com

# Security
BCRYPT_ROUNDS=12
```

## 🐳 Docker Deployment

### Build Production Image
```bash
# Build image
docker build -t high-performance-api:1.0.0 .

# Tag for registry
docker tag high-performance-api:1.0.0 your-registry/high-performance-api:1.0.0

# Push to registry
docker push your-registry/high-performance-api:1.0.0
```

### Production Docker Compose
```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7.0-alpine
    container_name: api-mongodb-prod
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: ${MONGODB_PASSWORD}
    volumes:
      - mongodb_prod_data:/data/db
    restart: always
    networks:
      - api-network-prod

  redis:
    image: redis:7-alpine
    container_name: api-redis-prod
    ports:
      - "6379:6379"
    command: redis-server --requirepass ${REDIS_PASSWORD} --appendonly yes
    volumes:
      - redis_prod_data:/data
    restart: always
    networks:
      - api-network-prod

  api:
    image: your-registry/high-performance-api:1.0.0
    container_name: api-prod
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
      MONGODB_URI: mongodb://admin:${MONGODB_PASSWORD}@mongodb:27017/high_performance_api?authSource=admin
      REDIS_HOST: redis
      REDIS_PORT: 6379
      REDIS_PASSWORD: ${REDIS_PASSWORD}
    depends_on:
      - mongodb
      - redis
    restart: always
    networks:
      - api-network-prod
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 3s
      retries: 3

networks:
  api-network-prod:
    driver: bridge

volumes:
  mongodb_prod_data:
  redis_prod_data:
```

## 🔧 AWS Deployment

### Using ECS
```bash
# Create ECR repository
aws ecr create-repository --repository-name high-performance-api

# Push image
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin 123456789.dkr.ecr.us-east-1.amazonaws.com
docker push 123456789.dkr.ecr.us-east-1.amazonaws.com/high-performance-api:latest

# Create ECS cluster
aws ecs create-cluster --cluster-name api-cluster

# Create task definition and service...
```

### Using Elastic Beanstalk
```bash
# Initialize EB
eb init -p "Node.js 18 running on 64bit Amazon Linux 2" high-performance-api

# Create environment
eb create api-env

# Deploy
eb deploy
```

## ☁️ Cloud Deployment Options

### 1. Heroku
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create high-performance-api

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set JWT_SECRET=your_secret

# Add MongoDB add-on
heroku addons:create mongolab

# Add Redis add-on
heroku addons:create rediscloud

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### 2. DigitalOcean
1. Create droplet with Node.js
2. SSH into droplet
3. Clone repository
4. Install dependencies: `npm install`
5. Install PM2: `npm install -g pm2`
6. Start app: `pm2 start src/index.js --name api`
7. Configure Nginx as reverse proxy
8. Setup SSL with Let's Encrypt

### 3. Render
```bash
# Create service on Render dashboard
# Connect GitHub repository
# Set environment variables
# Auto-deploys on push to main
```

### 4. Railway
```bash
# Install Railway CLI
npm install -g railway

# Login
railway login

# Link project
railway link

# Add services (MongoDB, Redis)
railway add

# Deploy
railway up
```

## 🔒 Security Hardening

### 1. Secrets Management
```bash
# Use AWS Secrets Manager
aws secretsmanager create-secret --name api/prod/jwt-secret --secret-string "your-secret"

# Use Vault
vault kv put secret/api/prod jwt_secret="your-secret"
```

### 2. SSL/TLS Configuration
```bash
# Generate self-signed cert (development)
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365

# Use Let's Encrypt (production)
certbot certonly --standalone -d api.example.com
```

### 3. Nginx Reverse Proxy
```nginx
upstream api {
    server api:3000;
}

server {
    listen 443 ssl http2;
    server_name api.example.com;

    ssl_certificate /etc/letsencrypt/live/api.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.example.com/privkey.pem;

    location / {
        proxy_pass http://api;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 📊 Monitoring Setup

### 1. PM2 Monitoring
```bash
# Install PM2
npm install -g pm2

# Start app with PM2
pm2 start src/index.js --name api

# Enable monitoring dashboard
pm2 web

# Access at http://localhost:9615
```

### 2. Prometheus
```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'api'
    static_configs:
      - targets: ['localhost:3000']
```

### 3. ELK Stack (Elasticsearch, Logstash, Kibana)
```bash
# Configure Filebeat to forward logs to Logstash
# Logstash processes and sends to Elasticsearch
# Kibana visualizes logs
```

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Run tests
        run: npm test
      
      - name: Build Docker image
        run: docker build -t api:latest .
      
      - name: Push to registry
        run: docker push your-registry/api:latest
      
      - name: Deploy to production
        run: |
          ssh user@prod-server 'cd /app && docker-compose pull && docker-compose up -d'
```

## 📈 Performance Optimization for Production

### 1. Load Balancing
```bash
# Use Nginx load balancer
upstream api_backend {
    server api1:3000;
    server api2:3000;
    server api3:3000;
}
```

### 2. Auto-Scaling
```yaml
# Kubernetes HPA
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
```

### 3. Database Optimization
```javascript
// Enable MongoDB read replicas
const options = {
  readPreference: 'secondaryPreferred',
  maxPoolSize: 20,
};

mongoose.connect(uri, options);
```

## 🚨 Disaster Recovery

### Backup Strategy
```bash
# Daily MongoDB backup
0 2 * * * mongodump --uri="mongodb://..." --out=/backups/$(date +\%Y\%m\%d)

# Redis backup
SAVE 900 1    # Save if 1 key changes in 900 seconds
SAVE 300 10   # Save if 10 keys change in 300 seconds
SAVE 60 10000 # Save if 10000 keys change in 60 seconds
```

### Restore Procedures
```bash
# Restore MongoDB from backup
mongorestore --uri="mongodb://..." /backups/backup_name

# Restore Redis from RDB file
redis-server --appendonly yes
# Manually copy dump.rdb file
```

## 🎯 Performance Targets

| Metric | Target | Threshold |
|--------|--------|-----------|
| Response Time (p95) | < 200ms | Alert if > 500ms |
| Error Rate | < 0.1% | Alert if > 1% |
| CPU Usage | < 60% | Alert if > 80% |
| Memory Usage | < 70% | Alert if > 85% |
| Database Connection Pool | 10-20 | Alert if > 30 |
| Cache Hit Rate | > 80% | Alert if < 70% |

## 📝 Deployment Runbook

### Deployment Steps
1. Run pre-deployment tests
2. Build Docker image
3. Push to registry
4. Update production environment variables
5. Deploy new version
6. Run smoke tests
7. Monitor error rate for 30 minutes
8. Notify team

### Rollback Procedure
1. Identify issue
2. Pull previous version
3. Deploy previous version
4. Verify health
5. Alert status page
6. Review logs for root cause

---

**Note:** Always test deployment procedures in staging before production!
