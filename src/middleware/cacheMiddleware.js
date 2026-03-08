/**
 * Cache middleware (no-op - Redis removed)
 * This middleware is now a pass-through and does not cache responses
 */
const cache = (ttl = 3600) => (req, res, next) => {
  // Pass through without caching
  next();
};

/**
 * Invalidate cache (no-op)
 */
const invalidateCache = async (pattern) => {
  // No-op
};

/**
 * Invalidate all cache (no-op)
 */
const flushCache = async () => {
  // No-op
};

module.exports = {
  cache,
  invalidateCache,
  flushCache,
};
