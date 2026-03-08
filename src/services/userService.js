const UserRepository = require('../repositories/userRepository');
const CacheService = require('./cacheService');
const logger = require('../utils/logger');

class UserService {
  /**
   * Get user by ID with caching
   */
  static async getUserById(userId) {
    try {
      const cacheKey = `user:${userId}`;
      
      // Try cache first
      let user = await CacheService.get(cacheKey);
      if (user) {
        logger.debug(`User from cache: ${userId}`);
        return user;
      }

      // Get from database
      user = await UserRepository.findById(userId);

      // Cache and return
      await CacheService.set(cacheKey, user.toJSON());
      return user;
    } catch (error) {
      logger.error(`Error getting user ${userId}:`, error.message);
      throw error;
    }
  }

  /**
   * Get all users with caching
   */
  static async getAllUsers(page = 1, limit = 10) {
    try {
      const cacheKey = `users:list:${page}:${limit}`;

      // Try cache first
      let result = await CacheService.get(cacheKey);
      if (result) {
        logger.debug(`Users list from cache: page ${page}`);
        return result;
      }

      // Get from database
      result = await UserRepository.findAll(page, limit);

      // Cache and return
      await CacheService.set(cacheKey, result, 1800); // 30 minutes
      return result;
    } catch (error) {
      logger.error('Error getting all users:', error.message);
      throw error;
    }
  }

  /**
   * Update user
   */
  static async updateUser(userId, updateData) {
    try {
      // Update in database
      const user = await UserRepository.update(userId, updateData);

      // Invalidate caches
      await CacheService.delete(`user:${userId}`);
      await CacheService.deleteByPattern('users:list:*');

      return user;
    } catch (error) {
      logger.error(`Error updating user ${userId}:`, error.message);
      throw error;
    }
  }

  /**
   * Delete user
   */
  static async deleteUser(userId) {
    try {
      // Delete from database
      const user = await UserRepository.delete(userId);

      // Invalidate caches
      await CacheService.delete(`user:${userId}`);
      await CacheService.deleteByPattern('users:list:*');
      await CacheService.delete(`refreshToken:${userId}`);

      return user;
    } catch (error) {
      logger.error(`Error deleting user ${userId}:`, error.message);
      throw error;
    }
  }

  /**
   * Search users
   */
  static async searchUsers(query) {
    try {
      const cacheKey = `users:search:${query}`;

      // Try cache first
      let results = await CacheService.get(cacheKey);
      if (results) {
        logger.debug(`Search results from cache: ${query}`);
        return results;
      }

      // Search in database
      results = await UserRepository.search(query);

      // Cache and return
      await CacheService.set(cacheKey, results, 900); // 15 minutes
      return results;
    } catch (error) {
      logger.error(`Error searching users for: ${query}:`, error.message);
      throw error;
    }
  }

  /**
   * Get user statistics
   */
  static async getUserStats() {
    try {
      const cacheKey = 'stats:users';

      // Try cache first
      let stats = await CacheService.get(cacheKey);
      if (stats) {
        return stats;
      }

      // Calculate stats (simplified example)
      const result = await UserRepository.findAll(1, 1);
      const totalUsers = result.pagination.total;

      stats = {
        totalUsers,
        timestamp: new Date(),
      };

      // Cache and return
      await CacheService.set(cacheKey, stats, 3600); // 1 hour
      return stats;
    } catch (error) {
      logger.error('Error getting user statistics:', error.message);
      throw error;
    }
  }
}

module.exports = UserService;
