const UserService = require('../services/userService');
const { asyncHandler } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

class UserController {
  /**
   * Get current user
   */
  static getCurrentUser = asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const user = await UserService.getUserById(userId);

    res.status(200).json({
      success: true,
      data: user.toJSON(),
    });
  });

  /**
   * Get user by ID
   */
  static getUserById = asyncHandler(async (req, res) => {
    const { userId } = req.params;
    const user = await UserService.getUserById(userId);

    res.status(200).json({
      success: true,
      data: user.toJSON(),
    });
  });

  /**
   * Get all users
   */
  static getAllUsers = asyncHandler(async (req, res) => {
    const { page = 1, limit = 10 } = req.query;

    const result = await UserService.getAllUsers(page, limit);

    res.status(200).json({
      success: true,
      data: result.data.map(u => u.toJSON()),
      pagination: result.pagination,
    });
  });

  /**
   * Update user
   */
  static updateUser = asyncHandler(async (req, res) => {
    const { userId } = req.params;
    const updateData = req.validatedBody;

    const user = await UserService.updateUser(userId, updateData);

    logger.info(`User updated: ${userId}`);
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: user.toJSON(),
    });
  });

  /**
   * Delete user
   */
  static deleteUser = asyncHandler(async (req, res) => {
    const { userId } = req.params;

    await UserService.deleteUser(userId);

    logger.info(`User deleted: ${userId}`);
    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
    });
  });

  /**
   * Search users
   */
  static searchUsers = asyncHandler(async (req, res) => {
    const { query } = req.query;

    if (!query || query.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Search query must be at least 2 characters',
      });
    }

    const results = await UserService.searchUsers(query);

    res.status(200).json({
      success: true,
      data: results.map(u => u.toJSON()),
    });
  });

  /**
   * Get user statistics
   */
  static getStats = asyncHandler(async (req, res) => {
    const stats = await UserService.getUserStats();

    res.status(200).json({
      success: true,
      data: stats,
    });
  });
}

module.exports = UserController;
