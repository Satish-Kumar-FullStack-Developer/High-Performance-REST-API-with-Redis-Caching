const express = require('express');
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const productRoutes = require('./productRoutes');
const logger = require('../utils/logger');

const router = express.Router();

/**
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

/**
 * API v1 routes
 */
router.use('/api/v1/auth', authRoutes);
router.use('/api/v1/users', userRoutes);
router.use('/api/v1/products', productRoutes);

/**
 * API documentation route
 */
router.get('/api/docs', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'High Performance REST API',
    version: '1.0.0',
    baseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
    endpoints: {
      auth: {
        register: 'POST /api/v1/auth/register',
        login: 'POST /api/v1/auth/login',
        logout: 'POST /api/v1/auth/logout',
        refreshToken: 'POST /api/v1/auth/refresh-token',
        changePassword: 'POST /api/v1/auth/change-password',
      },
      users: {
        getCurrentUser: 'GET /api/v1/users/me',
        getAllUsers: 'GET /api/v1/users',
        getUserById: 'GET /api/v1/users/:userId',
        searchUsers: 'GET /api/v1/users/search?query=',
        updateUser: 'PUT /api/v1/users/:userId',
        deleteUser: 'DELETE /api/v1/users/:userId',
        getStats: 'GET /api/v1/users/stats',
      },
      products: {
        createProduct: 'POST /api/v1/products',
        getAllProducts: 'GET /api/v1/products',
        getProductById: 'GET /api/v1/products/:productId',
        searchProducts: 'GET /api/v1/products/search/results?query=',
        getProductsByCategory: 'GET /api/v1/products/category/:category',
        getCategories: 'GET /api/v1/products/categories/list',
        getLowStockProducts: 'GET /api/v1/products/inventory/low-stock',
        getTopRatedProducts: 'GET /api/v1/products/trending/top-rated',
        updateProduct: 'PUT /api/v1/products/:productId',
        deleteProduct: 'DELETE /api/v1/products/:productId',
        updateStock: 'PATCH /api/v1/products/:productId/stock',
      },
    },
  });
});

module.exports = router;
