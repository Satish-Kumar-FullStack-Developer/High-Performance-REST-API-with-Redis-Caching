const express = require('express');
const ProductController = require('../controllers/productController');
const { authenticate, authorize } = require('../middleware/auth');
const { validate, validateQuery } = require('../utils/validators');
const { productSchemas } = require('../utils/validators');
const { cache } = require('../middleware/cacheMiddleware');

const router = express.Router();

/**
 * Create product
 */
router.post('/', authenticate, authorize('admin'), validate(productSchemas.create), ProductController.createProduct);

/**
 * Get all categories
 */
router.get('/categories/list', cache(3600), ProductController.getCategories);

/**
 * Search products
 */
router.get('/search/results', cache(1800), ProductController.searchProducts);

/**
 * Get low stock products
 */
router.get('/inventory/low-stock', authenticate, authorize('admin'), cache(1800), ProductController.getLowStockProducts);

/**
 * Get top-rated products
 */
router.get('/trending/top-rated', cache(3600), ProductController.getTopRatedProducts);

/**
 * Get all products
 */
router.get('/', cache(1800), ProductController.getAllProducts);

/**
 * Get products by category
 */
router.get('/category/:category', cache(1800), ProductController.getProductsByCategory);

/**
 * Get product by ID
 */
router.get('/:productId', cache(3600), ProductController.getProductById);

/**
 * Update product
 */
router.put('/:productId', authenticate, authorize('admin'), validate(productSchemas.update), ProductController.updateProduct);

/**
 * Delete product
 */
router.delete('/:productId', authenticate, authorize('admin'), ProductController.deleteProduct);

/**
 * Update product stock
 */
router.patch('/:productId/stock', authenticate, authorize('admin'), ProductController.updateStock);

module.exports = router;
