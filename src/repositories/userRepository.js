const User = require('../models/User');
const { NotFoundError, ConflictError } = require('../utils/errors');
const logger = require('../utils/logger');

class UserRepository {
  /**
   * Create a new user
   */
  static async create(userData) {
    try {
      // Check if email already exists
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        throw new ConflictError('Email already registered');
      }

      const user = new User(userData);
      await user.save();
      logger.info(`User created: ${user.email}`);
      return user;
    } catch (error) {
      logger.error('Error creating user:', error.message);
      throw error;
    }
  }

  /**
   * Find user by ID
   */
  static async findById(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new NotFoundError('User');
      }
      return user;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error finding user by ID:', error.message);
      throw error;
    }
  }

  /**
   * Find user by email
   */
  static async findByEmail(email) {
    try {
      const user = await User.findOne({ email });
      return user;
    } catch (error) {
      logger.error('Error finding user by email:', error.message);
      throw error;
    }
  }

  /**
   * Find user with password field (for authentication)
   */
  static async findByEmailWithPassword(email) {
    try {
      const user = await User.findOne({ email }).select('+password');
      return user;
    } catch (error) {
      logger.error('Error finding user with password:', error.message);
      throw error;
    }
  }

  /**
   * Update user
   */
  static async update(userId, updateData) {
    try {
      const user = await User.findByIdAndUpdate(userId, updateData, {
        new: true,
        runValidators: true,
      });
      if (!user) {
        throw new NotFoundError('User');
      }
      logger.info(`User updated: ${user.email}`);
      return user;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error updating user:', error.message);
      throw error;
    }
  }

  /**
   * Delete user
   */
  static async delete(userId) {
    try {
      const user = await User.findByIdAndDelete(userId);
      if (!user) {
        throw new NotFoundError('User');
      }
      logger.info(`User deleted: ${user.email}`);
      return user;
    } catch (error) {
      if (error instanceof NotFoundError) throw error;
      logger.error('Error deleting user:', error.message);
      throw error;
    }
  }

  /**
   * Get all users with pagination
   */
  static async findAll(page = 1, limit = 10, filter = {}) {
    try {
      const skip = (page - 1) * limit;
      
      const users = await User.find(filter)
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

      const total = await User.countDocuments(filter);

      return {
        data: users,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      logger.error('Error finding users:', error.message);
      throw error;
    }
  }

  /**
   * Search users by email or name
   */
  static async search(query) {
    try {
      const users = await User.find({
        $or: [
          { email: { $regex: query, $options: 'i' } },
          { name: { $regex: query, $options: 'i' } },
        ],
      });
      return users;
    } catch (error) {
      logger.error('Error searching users:', error.message);
      throw error;
    }
  }

  /**
   * Update login info
   */
  static async updateLoginInfo(userId) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        {
          lastLogin: new Date(),
          $inc: { loginCount: 1 },
        },
        { new: true }
      );
      return user;
    } catch (error) {
      logger.error('Error updating login info:', error.message);
      throw error;
    }
  }

  /**
   * Check if email exists
   */
  static async emailExists(email) {
    try {
      const user = await User.findOne({ email });
      return !!user;
    } catch (error) {
      logger.error('Error checking email existence:', error.message);
      throw error;
    }
  }
}

module.exports = UserRepository;
