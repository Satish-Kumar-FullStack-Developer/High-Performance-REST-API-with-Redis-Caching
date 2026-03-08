/**
 * Redis configuration (disabled - file kept for compatibility)
 * Redis has been removed from this project
 */

// Stub functions for backward compatibility
const initializeRedis = async () => {
  throw new Error('Redis is not configured in this project');
};

const getRedisClient = () => {
  throw new Error('Redis client is not available');
};

const closeRedis = async () => {
  // No-op
};

const testRedisConnection = async () => {
  return false;
};

module.exports = {
  initializeRedis,
  getRedisClient,
  closeRedis,
  testRedisConnection,
};
