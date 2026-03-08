const UserRepository = require('../repositories/userRepository');
const CacheService = require('./cacheService');
const { hashPassword, comparePassword, generateToken, generateRefreshToken } = require('../utils/helpers');
const { AuthenticationError } = require('../utils/errors');
const logger = require('../utils/logger');

class AuthService {
  /**
   * Register a new user
   */
  static async register(userData) {
    try {
      // Hash password
      const hashedPassword = await hashPassword(userData.password);
      
      // Create user
      const user = await UserRepository.create({
        ...userData,
        password: hashedPassword,
      });

      // Clear user list cache
      await CacheService.deleteByPattern('users:*');

      return {
        user: user.toJSON(),
        message: 'User registered successfully',
      };
    } catch (error) {
      logger.error('Registration error:', error.message);
      throw error;
    }
  }

  /**
   * Login user
   */
  static async login(email, password) {
    try {
      // Find user with password field
      const user = await UserRepository.findByEmailWithPassword(email);
      if (!user) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Verify password
      const isPasswordValid = await comparePassword(password, user.password);
      if (!isPasswordValid) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Update login info
      await UserRepository.updateLoginInfo(user._id);

      // Generate tokens
      const token = generateToken({ id: user._id, email: user.email, role: user.role });
      const refreshToken = generateRefreshToken({ id: user._id, email: user.email });

      // Cache refresh token (optional, for token management)
      await CacheService.set(
        `refreshToken:${user._id}`,
        { token: refreshToken, email: user.email },
        2592000 // 30 days
      );

      logger.info(`User logged in: ${user.email}`);

      return {
        user: user.toJSON(),
        token,
        refreshToken,
        message: 'Login successful',
      };
    } catch (error) {
      logger.error('Login error:', error.message);
      throw error;
    }
  }

  /**
   * Refresh access token
   */
  static async refreshToken(userId, refreshToken) {
    try {
      // Verify refresh token validity (could check cache)
      const cachedToken = await CacheService.get(`refreshToken:${userId}`);
      
      if (!cachedToken || cachedToken.token !== refreshToken) {
        throw new AuthenticationError('Invalid refresh token');
      }

      // Get user
      const user = await UserRepository.findById(userId);

      // Generate new access token
      const newToken = generateToken({ id: user._id, email: user.email, role: user.role });

      logger.info(`Token refreshed for user: ${user.email}`);

      return {
        token: newToken,
        message: 'Token refreshed successfully',
      };
    } catch (error) {
      logger.error('Token refresh error:', error.message);
      throw error;
    }
  }

  /**
   * Logout user
   */
  static async logout(userId) {
    try {
      // Invalidate refresh token
      await CacheService.delete(`refreshToken:${userId}`);
      logger.info(`User logged out: ${userId}`);
      return { message: 'Logout successful' };
    } catch (error) {
      logger.error('Logout error:', error.message);
      throw error;
    }
  }

  /**
   * Change password
   */
  static async changePassword(userId, oldPassword, newPassword) {
    try {
      // Get user with password
      const user = await UserRepository.findById(userId);
      const userWithPassword = await UserRepository.findByEmailWithPassword(user.email);

      // Verify old password
      const isPasswordValid = await comparePassword(oldPassword, userWithPassword.password);
      if (!isPasswordValid) {
        throw new AuthenticationError('Current password is incorrect');
      }

      // Hash new password
      const hashedPassword = await hashPassword(newPassword);

      // Update password
      await UserRepository.update(userId, { password: hashedPassword });

      logger.info(`Password changed for user: ${user.email}`);

      return { message: 'Password changed successfully' };
    } catch (error) {
      logger.error('Change password error:', error.message);
      throw error;
    }
  }
}

module.exports = AuthService;
