const AuthService = require('../services/authService');
const { asyncHandler } = require('../middleware/errorHandler');
const logger = require('../utils/logger');

class AuthController {
  /**
   * Register user
   */
  static register = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.validatedBody;

    const result = await AuthService.register({
      name,
      email,
      password,
      role,
    });

    logger.info(`User registered: ${email}`);
    res.status(201).json({
      success: true,
      message: result.message,
      data: result.user,
    });
  });

  /**
   * Login user
   */
  static login = asyncHandler(async (req, res) => {
    const { email, password } = req.validatedBody;

    const result = await AuthService.login(email, password);

    logger.info(`User logged in: ${email}`);
    res.status(200).json({
      success: true,
      message: result.message,
      data: {
        user: result.user,
        token: result.token,
        refreshToken: result.refreshToken,
      },
    });
  });

  /**
   * Refresh token
   */
  static refreshToken = asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;
    const userId = req.user.id;

    const result = await AuthService.refreshToken(userId, refreshToken);

    res.status(200).json({
      success: true,
      message: result.message,
      data: {
        token: result.token,
      },
    });
  });

  /**
   * Logout user
   */
  static logout = asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const result = await AuthService.logout(userId);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  });

  /**
   * Change password
   */
  static changePassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.validatedBody;
    const userId = req.user.id;

    const result = await AuthService.changePassword(userId, oldPassword, newPassword);

    logger.info(`Password changed for user: ${userId}`);
    res.status(200).json({
      success: true,
      message: result.message,
    });
  });
}

module.exports = AuthController;
