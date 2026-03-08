const ProductRepository = require('../repositories/productRepository');
const CacheService = require('./cacheService');
const logger = require('../utils/logger');

class ProductService {
  /**
   * Create product
   */
  static async createProduct(productData) {
    try {
      const product = await ProductRepository.create(productData);

      // Invalidate caches
      await CacheService.deleteByPattern('products:*');
      await CacheService.deleteByPattern('categories:*');

      return product;
    } catch (error) {
      logger.error('Error creating product:', error.message);
      throw error;
    }
  }

  /**
   * Get product by ID with caching
   */
  static async getProductById(productId) {
    try {
      const cacheKey = `product:${productId}`;

      // Try cache first
      let product = await CacheService.get(cacheKey);
      if (product) {
        logger.debug(`Product from cache: ${productId}`);
        return product;
      }

      // Get from database
      product = await ProductRepository.findById(productId);

      // Cache and return
      await CacheService.set(cacheKey, product);
      return product;
    } catch (error) {
      logger.error(`Error getting product ${productId}:`, error.message);
      throw error;
    }
  }

  /**
   * Get all products with caching
   */
  static async getAllProducts(page = 1, limit = 10, filter = {}) {
    try {
      const cacheKey = `products:list:${page}:${limit}:${JSON.stringify(filter)}`;

      // Try cache first
      let result = await CacheService.get(cacheKey);
      if (result) {
        logger.debug(`Products list from cache: page ${page}`);
        return result;
      }

      // Get from database
      result = await ProductRepository.findAll(page, limit, filter);

      // Cache and return
      await CacheService.set(cacheKey, result, 1800); // 30 minutes
      return result;
    } catch (error) {
      logger.error('Error getting all products:', error.message);
      throw error;
    }
  }

  /**
   * Update product
   */
  static async updateProduct(productId, updateData) {
    try {
      const product = await ProductRepository.update(productId, updateData);

      // Invalidate caches
      await CacheService.delete(`product:${productId}`);
      await CacheService.deleteByPattern('products:*');

      return product;
    } catch (error) {
      logger.error(`Error updating product ${productId}:`, error.message);
      throw error;
    }
  }

  /**
   * Delete product
   */
  static async deleteProduct(productId) {
    try {
      const product = await ProductRepository.delete(productId);

      // Invalidate caches
      await CacheService.delete(`product:${productId}`);
      await CacheService.deleteByPattern('products:*');

      return product;
    } catch (error) {
      logger.error(`Error deleting product ${productId}:`, error.message);
      throw error;
    }
  }

  /**
   * Search products
   */
  static async searchProducts(query, page = 1, limit = 10) {
    try {
      const cacheKey = `products:search:${query}:${page}:${limit}`;

      // Try cache first
      let results = await CacheService.get(cacheKey);
      if (results) {
        logger.debug(`Search results from cache: ${query}`);
        return results;
      }

      // Search in database
      results = await ProductRepository.search(query, page, limit);

      // Cache and return
      await CacheService.set(cacheKey, results, 1800); // 30 minutes
      return results;
    } catch (error) {
      logger.error(`Error searching products for: ${query}:`, error.message);
      throw error;
    }
  }

  /**
   * Get products by category
   */
  static async getProductsByCategory(category, page = 1, limit = 10) {
    try {
      const cacheKey = `products:category:${category}:${page}:${limit}`;

      // Try cache first
      let results = await CacheService.get(cacheKey);
      if (results) {
        logger.debug(`Category products from cache: ${category}`);
        return results;
      }

      // Get from database
      results = await ProductRepository.findByCategory(category, page, limit);

      // Cache and return
      await CacheService.set(cacheKey, results, 1800); // 30 minutes
      return results;
    } catch (error) {
      logger.error(`Error getting products for category ${category}:`, error.message);
      throw error;
    }
  }

  /**
   * Get categories with caching
   */
  static async getCategories() {
    try {
      const cacheKey = 'products:categories';

      // Try cache first
      let categories = await CacheService.get(cacheKey);
      if (categories) {
        logger.debug('Categories from cache');
        return categories;
      }

      // Get from database
      categories = await ProductRepository.getCategories();

      // Cache and return
      await CacheService.set(cacheKey, categories, 3600); // 1 hour
      return categories;
    } catch (error) {
      logger.error('Error getting categories:', error.message);
      throw error;
    }
  }

  /**
   * Get low stock products
   */
  static async getLowStockProducts(threshold = 10) {
    try {
      const cacheKey = `products:lowstock:${threshold}`;

      // Try cache first
      let products = await CacheService.get(cacheKey);
      if (products) {
        return products;
      }

      // Get from database
      products = await ProductRepository.getLowStockProducts(threshold);

      // Cache and return
      await CacheService.set(cacheKey, products, 1800); // 30 minutes
      return products;
    } catch (error) {
      logger.error('Error getting low stock products:', error.message);
      throw error;
    }
  }

  /**
   * Get top-rated products
   */
  static async getTopRatedProducts(limit = 10) {
    try {
      const cacheKey = `products:toprated:${limit}`;

      // Try cache first
      let products = await CacheService.get(cacheKey);
      if (products) {
        logger.debug('Top-rated products from cache');
        return products;
      }

      // Get from database
      products = await ProductRepository.getTopRated(limit);

      // Cache and return
      await CacheService.set(cacheKey, products, 3600); // 1 hour
      return products;
    } catch (error) {
      logger.error('Error getting top-rated products:', error.message);
      throw error;
    }
  }

  /**
   * Update product stock
   */
  static async updateStock(productId, quantity) {
    try {
      const product = await ProductRepository.updateStock(productId, quantity);

      // Invalidate caches
      await CacheService.delete(`product:${productId}`);
      await CacheService.deleteByPattern('products:*');

      return product;
    } catch (error) {
      logger.error(`Error updating stock for product ${productId}:`, error.message);
      throw error;
    }
  }
}

module.exports = ProductService;
