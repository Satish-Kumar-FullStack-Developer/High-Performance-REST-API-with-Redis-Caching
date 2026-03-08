const express = require('express');
const UserController = require('../controllers/userController');
const { authenticate, authorize, verifyOwnershipOrAdmin } = require('../middleware/auth');
const { validate, validateQuery } = require('../utils/validators');
const { userSchemas } = require('../utils/validators');
const { cache } = require('../middleware/cacheMiddleware');

const router = express.Router();

/**
 * Get current user
 */
router.get('/me', authenticate, UserController.getCurrentUser);

/**
 * Get user statistics
 */
router.get('/stats', authenticate, authorize('admin'), cache(3600), UserController.getStats);

/**
 * Search users
 */
router.get('/search', authenticate, authorize('admin'), UserController.searchUsers);

/**
 * Get all users
 */
router.get('/', authenticate, authorize('admin'), cache(1800), UserController.getAllUsers);

/**
 * Get user by ID
 */
router.get('/:userId', authenticate, cache(1800), UserController.getUserById);

/**
 * Update user
 */
router.put('/:userId', authenticate, verifyOwnershipOrAdmin, validate(userSchemas.update), UserController.updateUser);

/**
 * Delete user
 */
router.delete('/:userId', authenticate, verifyOwnershipOrAdmin, UserController.deleteUser);

module.exports = router;
