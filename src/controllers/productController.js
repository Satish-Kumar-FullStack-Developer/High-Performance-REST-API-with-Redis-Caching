const ProductService = require('../services/productService');
const { asyncHandler } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

class ProductController {
  /**
   * Create product
   */
  static createProduct = asyncHandler(async (req, res) => {
    const productData = req.validatedBody;

    const product = await ProductService.createProduct(productData);

    logger.info(`Product created: ${product.name}`);
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  });

  /**
   * Get product by ID
   */
  static getProductById = asyncHandler(async (req, res) => {
    const { productId } = req.params;

    const product = await ProductService.getProductById(productId);

    res.status(200).json({
      success: true,
      data: product,
    });
  });

  /**
   * Get all products
   */
  static getAllProducts = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10, category, sort } = req.query;

    const filter = category ? { category } : {};

    const result = await ProductService.getAllProducts(page, limit, filter);

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    });
  });

  /**
   * Update product
   */
  static updateProduct = asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const updateData = req.validatedBody;

    const product = await ProductService.updateProduct(productId, updateData);

    logger.info(`Product updated: ${productId}`);
    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product,
    });
  });

  /**
   * Delete product
   */
  static deleteProduct = asyncHandler(async (req, res) => {
    const { productId } = req.params;

    await ProductService.deleteProduct(productId);

    logger.info(`Product deleted: ${productId}`);
    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  });

  /**
   * Search products
   */
  static searchProducts = asyncHandler(async (req, res) => {
    const { query, page = 1, limit = 10 } = req.query;

    if (!query || query.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 2 characters',
      });
    }

    const result = await ProductService.searchProducts(query, page, limit);

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    });
  });

  /**
   * Get products by category
   */
  static getProductsByCategory = asyncHandler(async (req, res) => {
    const { category } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const result = await ProductService.getProductsByCategory(category, page, limit);

    res.status(200).json({
      success: true,
      data: result.data,
      pagination: result.pagination,
    });
  });

  /**
   * Get all categories
   */
  static getCategories = asyncHandler(async (req, res) => {
    const categories = await ProductService.getCategories();

    res.status(200).json({
      success: true,
      data: categories,
    });
  });

  /**
   * Get low stock products
   */
  static getLowStockProducts = asyncHandler(async (req, res) => {
    const { threshold = 10 } = req.query;

    const products = await ProductService.getLowStockProducts(threshold);

    res.status(200).json({
      success: true,
      data: products,
    });
  });

  /**
   * Get top-rated products
   */
  static getTopRatedProducts = asyncHandler(async (req, res) => {
    const { limit = 10 } = req.query;

    const products = await ProductService.getTopRatedProducts(limit);

    res.status(200).json({
      success: true,
      data: products,
    });
  });

  /**
   * Update product stock
   */
  static updateStock = asyncHandler(async (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    const product = await ProductService.updateStock(productId, quantity);

    logger.info(`Stock updated for product: ${productId}`);
    res.status(200).json({
      success: true,
      message: 'Stock updated successfully',
      data: product,
    });
  });
}

module.exports = ProductController;
