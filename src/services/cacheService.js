const { getRedisClient } = require('../config/redis');
const config = require('../config/environment');
const logger = require('../utils/logger');

class CacheService {
  /**
   * Get value from cache
   */
  static async get(key) {
    try {
      const client = getRedisClient();
      const value = await client.get(key);
      
      if (value) {
        logger.debug(`Cache hit: ${key}`);
        return JSON.parse(value);
      }
      
      return null;
    } catch (error) {
      logger.debug(`Cache get error for key ${key}: ${error.message} (continuing without cache)`);
      return null;
    }
  }

  /**
   * Set value in cache with TTL
   */
  static async set(key, value, ttl = config.redis.cacheTTL) {
    try {
      const client = getRedisClient();
      await client.setEx(key, ttl, JSON.stringify(value));
      logger.debug(`Cache set: ${key} (TTL: ${ttl}s)`);
      return true;
    } catch (error) {
      logger.error(`Cache set error for key ${key}:`, error.message);
      return false;
    }
  }

  /**
   * Delete cache key
   */
  static async delete(key) {
    try {
      const client = getRedisClient();
      await client.del(key);
      logger.debug(`Cache deleted: ${key}`);
      return true;
    } catch (error) {
      logger.error(`Cache delete error for key ${key}:`, error.message);
      return false;
    }
  }

  /**
   * Delete multiple cache keys by pattern
   */
  static async deleteByPattern(pattern) {
    try {
      const client = getRedisClient();
      const keys = await client.keys(pattern);
      
      if (keys.length > 0) {
        await client.del(keys);
        logger.debug(`Cache deleted ${keys.length} keys matching pattern: ${pattern}`);
      }
      
      return keys.length;
    } catch (error) {
      logger.error(`Cache delete by pattern error for ${pattern}:`, error.message);
      return 0;
    }
  }

  /**
   * Get or set pattern - returns cached value or sets new one
   */
  static async getOrSet(key, fetchFn, ttl = config.redis.cacheTTL) {
    try {
      // Try to get from cache
      const cached = await this.get(key);
      if (cached) return cached;

      // Get fresh data
      const data = await fetchFn();

      // Cache and return
      await this.set(key, data, ttl);
      return data;
    } catch (error) {
      logger.error(`Cache getOrSet error for key ${key}:`, error.message);
      throw error;
    }
  }

  /**
   * Get multiple values
   */
  static async mget(keys) {
    try {
      const client = getRedisClient();
      const values = await client.mGet(keys);
      
      return values.map((value) => (value ? JSON.parse(value) : null));
    } catch (error) {
      logger.error('Cache mget error:', error.message);
      return keys.map(() => null);
    }
  }

  /**
   * Set multiple values
   */
  static async mset(keyValuePairs, ttl = config.redis.cacheTTL) {
    try {
      const client = getRedisClient();
      const pipeline = client.multi();

      for (const [key, value] of Object.entries(keyValuePairs)) {
        pipeline.setEx(key, ttl, JSON.stringify(value));
      }

      await pipeline.exec();
      logger.debug(`Cache mset: ${Object.keys(keyValuePairs).length} keys`);
      return true;
    } catch (error) {
      logger.error('Cache mset error:', error.message);
      return false;
    }
  }

  /**
   * Increment a counter
   */
  static async incr(key) {
    try {
      const client = getRedisClient();
      const value = await client.incr(key);
      return value;
    } catch (error) {
      logger.error(`Cache incr error for key ${key}:`, error.message);
      return null;
    }
  }

  /**
   * Decrement a counter
   */
  static async decr(key) {
    try {
      const client = getRedisClient();
      const value = await client.decr(key);
      return value;
    } catch (error) {
      logger.error(`Cache decr error for key ${key}:`, error.message);
      return null;
    }
    }

  /**
   * Check if key exists
   */
  static async exists(key) {
    try {
      const client = getRedisClient();
      const exists = await client.exists(key);
      return exists === 1;
    } catch (error) {
      logger.error(`Cache exists error for key ${key}:`, error.message);
      return false;
    }
  }

  /**
   * Get TTL of a key
   */
  static async ttl(key) {
    try {
      const client = getRedisClient();
      return await client.ttl(key);
    } catch (error) {
      logger.error(`Cache ttl error for key ${key}:`, error.message);
      return -1;
    }
  }

  /**
   * Clear all cache
   */
  static async flush() {
    try {
      const client = getRedisClient();
      await client.flushDb();
      logger.info('Cache flushed');
      return true;
    } catch (error) {
      logger.error('Cache flush error:', error.message);
      return false;
    }
  }

  /**
   * Get cache statistics
   */
  static async getStats() {
    try {
      const client = getRedisClient();
      const info = await client.info('stats');
      return info;
    } catch (error) {
      logger.error('Cache stats error:', error.message);
      return null;
    }
  }
}

module.exports = CacheService;
