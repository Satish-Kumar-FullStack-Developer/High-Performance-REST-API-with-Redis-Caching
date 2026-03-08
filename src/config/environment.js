require('dotenv').config();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/high_performance_api',
    dbName: process.env.DB_NAME || 'high_performance_api',
  },
  

  
  jwt: {
    secret: process.env.JWT_SECRET || 'your_super_secret_jwt_key',
    expiry: process.env.JWT_EXPIRY || '7d',
    refreshSecret: process.env.REFRESH_TOKEN_SECRET || 'your_refresh_token_secret',
    refreshExpiry: process.env.REFRESH_TOKEN_EXPIRY || '30d',
  },
  
  api: {
    rateLimit: parseInt(process.env.API_RATE_LIMIT) || 100,
    rateLimitWindow: parseInt(process.env.API_RATE_WINDOW) || 15,
  },
  
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    format: process.env.LOG_FORMAT || 'combined',
  },
  
  cors: {
    origin: process.env.CORS_ORIGIN || '*',
  },
  
  security: {
    bcryptRounds: parseInt(process.env.BCRYPT_ROUNDS) || 10,
  },
};

module.exports = config;
