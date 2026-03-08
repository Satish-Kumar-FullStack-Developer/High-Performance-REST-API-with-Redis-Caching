const Product = require('../models/Product');
const { NotFoundError, ConflictError } = require('../utils/errors');
const logger = require('../utils/logger');

class ProductRepository {
  /**
   * Create a new product
   */
  static async create(productData) {
    try {
      // Check if SKU already exists
      if (productData.sku) {
        const existingSKU = await Product.findOne({ sku: productData.sku });
        if (existingSKU) {
          throw new ConflictError('SKU already exists');
        }
      }

      const product = new Product(productData);
      await product.save();
      logger.info(`Product created: ${product.name}`);
      return product;
    } catch (error) {
      logger.error('Error creating product:', error.message);
      throw error;
    }
  }

  /**
   * Find product by ID
   */
  static async findById(productId) {
    try {
      const product = await Product.findById(productId);
      if (!product) {
        throw new NotFoundError('Product');
      }
      return product;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error finding product by ID:', error.message);
      throw error;
    }
  }

  /**
   * Find product by SKU
   */
  static async findBySKU(sku) {
    try {
      const product = await Product.findOne({ sku });
      return product;
    } catch (error) {
      logger.error('Error finding product by SKU:', error.message);
      throw error;
    }
  }

  /**
   * Update product
   */
  static async update(productId, updateData) {
    try {
      // Check if new SKU conflicts with existing ones
      if (updateData.sku) {
        const existingSKU = await Product.findOne({
          _id: { $ne: productId },
          sku: updateData.sku,
        });
        if (existingSKU) {
          throw new ConflictError('SKU already exists');
        }
      }

      const product = await Product.findByIdAndUpdate(productId, updateData, {
        new: true,
        runValidators: true,
      });
      if (!product) {
        throw new NotFoundError('Product');
      }
      logger.info(`Product updated: ${product.name}`);
      return product;
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof ConflictError) {
        throw error;
      }
      logger.error('Error updating product:', error.message);
      throw error;
    }
  }

  /**
   * Delete product
   */
  static async delete(productId) {
    try {
      const product = await Product.findByIdAndDelete(productId);
      if (!product) {
        throw new NotFoundError('Product');
      }
      logger.info(`Product deleted: ${product.name}`);
      return product;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error deleting product:', error.message);
      throw error;
    }
  }

  /**
   * Get all products with filtering and pagination
   */
  static async findAll(
    page = 1,
    limit = 10,
    filter = {},
    sort = { createdAt: -1 }
  ) {
    try {
      const skip = (page - 1) * limit;

      // Build filter
      const query = { isActive: true, ...filter };

      const products = await Product.find(query)
        .skip(skip)
        .limit(limit)
        .sort(sort);

      const total = await Product.countDocuments(query);

      return {
        data: products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error('Error finding products:', error.message);
      throw error;
    }
  }

  /**
   * Search products by text
   */
  static async search(query, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;

      const products = await Product.find(
        { $text: { $search: query }, isActive: true },
        { score: { $meta: 'textScore' } }
      )
        .sort({ score: { $meta: 'textScore' } })
        .skip(skip)
        .limit(limit);

      const total = await Product.countDocuments({
        $text: { $search: query },
        isActive: true,
      });

      return {
        data: products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error('Error searching products:', error.message);
      throw error;
    }
  }

  /**
   * Find products by category
   */
  static async findByCategory(category, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;

      const products = await Product.find({
        category,
        isActive: true,
      })
        .skip(skip)
        .limit(limit)
        .sort({ rating: -1 });

      const total = await Product.countDocuments({
        category,
        isActive: true,
      });

      return {
        data: products,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error('Error finding products by category:', error.message);
      throw error;
    }
  }

  /**
   * Update stock
   */
  static async updateStock(productId, quantity) {
    try {
      const product = await Product.findByIdAndUpdate(
        productId,
        { $inc: { stock: quantity } },
        { new: true, runValidators: true }
      );
      if (!product) {
        throw new NotFoundError('Product');
      }
      return product;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error updating stock:', error.message);
      throw error;
    }
  }

  /**
   * Get low stock products
   */
  static async getLowStockProducts(threshold = 10) {
    try {
      const products = await Product.find({
        stock: { $lt: threshold },
        isActive: true,
      }).sort({ stock: 1 });
      return products;
    } catch (error) {
      logger.error('Error getting low stock products:', error.message);
      throw error;
    }
  }

  /**
   * Get top-rated products
   */
  static async getTopRated(limit = 10) {
    try {
      const products = await Product.find({ isActive: true })
        .sort({ rating: -1, reviewCount: -1 })
        .limit(limit);
      return products;
    } catch (error) {
      logger.error('Error getting top-rated products:', error.message);
      throw error;
    }
  }

  /**
   * Get categories
   */
  static async getCategories() {
    try {
      const categories = await Product.distinct('category', {
        isActive: true,
      });
      return categories;
    } catch (error) {
      logger.error('Error getting categories:', error.message);
      throw error;
    }
  }
}

module.exports = ProductRepository;
