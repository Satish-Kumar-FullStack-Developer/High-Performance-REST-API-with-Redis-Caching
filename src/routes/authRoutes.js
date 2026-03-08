const express = require('express');
const AuthController = require('../controllers/authController');
const { validate } = require('../utils/validators');
const { userSchemas } = require('../utils/validators');

const router = express.Router();

/**
 * Auth routes
 */
router.post('/register', validate(userSchemas.create), AuthController.register);
router.post('/login', validate(userSchemas.login), AuthController.login);
router.post('/refresh-token', AuthController.refreshToken);
router.post('/logout', AuthController.logout);
router.post('/change-password', AuthController.changePassword);

module.exports = router;
