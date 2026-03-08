const { verifyToken } = require('../utils/helpers');
const { AuthenticationError, AuthorizationError } = require('../utils/errors');
const logger = require('../utils/logger');

/**
 * Verify JWT token middleware
 */
const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('No token provided');
    }

    const token = authHeader.slice(7);

    try {
      const decoded = verifyToken(token);
      req.user = decoded;
      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        throw new AuthenticationError('Token has expired');
      }
      if (error.name === 'JsonWebTokenError') {
        throw new AuthenticationError('Invalid token');
      }
      throw error;
    }
  } catch (error) {
    logger.error('Authentication error:', error.message);
    res.status(error.statusCode || 401).json({
      success: false,
      message: error.message || 'Authentication failed',
    });
  }
};

/**
 * Authorize by role middleware
 */
const authorize = (...allowedRoles) => (req, res, next) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new AuthorizationError('Insufficient permissions');
    }

    next();
  } catch (error) {
    logger.error('Authorization error:', error.message);
    res.status(error.statusCode || 403).json({
      success: false,
      message: error.message || 'Authorization failed',
    });
  }
};

/**
 * Verify user ownership or admin
 */
const verifyOwnershipOrAdmin = (req, res, next) => {
  try {
    if (!req.user) {
      throw new AuthenticationError('User not authenticated');
    }

    const resourceUserId = req.params.userId || req.body.userId;

    if (req.user.role !== 'admin' && req.user.id !== resourceUserId) {
      throw new AuthorizationError('You can only access your own resources');
    }

    next();
  } catch (error) {
    logger.error('Ownership verification error:', error.message);
    res.status(error.statusCode || 403).json({
      success: false,
      message: error.message || 'Not authorized to access this resource',
    });
  }
};

module.exports = {
  authenticate,
  authorize,
  verifyOwnershipOrAdmin,
};
