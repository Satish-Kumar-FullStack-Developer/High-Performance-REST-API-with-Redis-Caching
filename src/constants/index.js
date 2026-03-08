// HTTP Status codes and messages
const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

// User roles
const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
};

// Cache keys patterns
const CACHE_KEYS = {
  USER: (id) => `user:${id}`,
  USERS_LIST: (page, limit) => `users:list:${page}:${limit}`,
  USERS_SEARCH: (query) => `users:search:${query}`,
  USER_STATS: 'stats:users',
  REFRESH_TOKEN: (id) => `refreshToken:${id}`,
  
  PRODUCT: (id) => `product:${id}`,
  PRODUCTS_LIST: (page, limit, filter) => `products:list:${page}:${limit}:${JSON.stringify(filter)}`,
  PRODUCTS_CATEGORY: (cat, page, limit) => `products:category:${cat}:${page}:${limit}`,
  PRODUCTS_SEARCH: (query, page, limit) => `products:search:${query}:${page}:${limit}`,
  PRODUCTS_LOWSTOCK: (threshold) => `products:lowstock:${threshold}`,
  PRODUCTS_TOPRATED: (limit) => `products:toprated:${limit}`,
  CATEGORIES: 'products:categories',
};

// Default pagination
const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
};

// Cache TTL (Time To Live) in seconds
const CACHE_TTL = {
  SHORT: 900,      // 15 minutes
  MEDIUM: 1800,    // 30 minutes
  LONG: 3600,      // 1 hour
  VERY_LONG: 86400, // 24 hours
};

// Validation constants
const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8,
  MIN_NAME_LENGTH: 2,
  MAX_NAME_LENGTH: 100,
  MIN_SEARCH_LENGTH: 2,
  EMAIL_REGEX: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
  PASSWORD_REGEX: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
};

// Rate limiting constants
const RATE_LIMIT = {
  WINDOW_MS: 15 * 60 * 1000, // 15 minutes
  MAX_REQUESTS: 100,
};

// Error messages
const ERROR_MESSAGES = {
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Forbidden access',
  NOT_FOUND: 'Resource not found',
  INVALID_EMAIL: 'Invalid email format',
  INVALID_PASSWORD: 'Password must contain uppercase, lowercase, number and special character',
  EMAIL_EXISTS: 'Email already registered',
  INVALID_CREDENTIALS: 'Invalid email or password',
  TOKEN_EXPIRED: 'Token has expired',
  INVALID_TOKEN: 'Invalid token',
  INVALID_INPUT: 'Invalid input data',
  INTERNAL_ERROR: 'Internal server error',
};

// Success messages
const SUCCESS_MESSAGES = {
  LOGIN: 'Login successful',
  LOGOUT: 'Logout successful',
  REGISTER: 'User registered successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  USER_UPDATED: 'User updated successfully',
  USER_DELETED: 'User deleted successfully',
  PRODUCT_CREATED: 'Product created successfully',
  PRODUCT_UPDATED: 'Product updated successfully',
  PRODUCT_DELETED: 'Product deleted successfully',
  STOCK_UPDATED: 'Stock updated successfully',
};

module.exports = {
  HTTP_STATUS,
  USER_ROLES,
  CACHE_KEYS,
  PAGINATION,
  CACHE_TTL,
  VALIDATION,
  RATE_LIMIT,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
};
