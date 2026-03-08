require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const rateLimit = require('express-rate-limit');
const morgan = require('morgan');

const config = require('./config/environment');
const { connectDB } = require('./config/database');
const logger = require('./utils/logger');
const routes = require('./routes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();

/**
 * Trust proxy
 */
app.set('trust proxy', 1);

/**
 * Security Middleware
 */
app.use(helmet());
app.use(cors({ origin: config.cors.origin }));

/**
 * Body Parser Middleware
 */
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

/**
 * Compression Middleware
 */
app.use(compression());

/**
 * Request Logging Middleware
 */
app.use(morgan(config.logging.format, {
  stream: {
    write: (message) => logger.info(message.trim()),
  },
}));

/**
 * Rate Limiting
 */
const limiter = rateLimit({
  windowMs: config.api.rateLimitWindow * 60 * 1000,
  max: config.api.rateLimit,
  message: 'Too many requests, please try again later',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

/**
 * Routes
 */
app.use('/', routes);

/**
 * 404 Handler
 */
app.use(notFound);

/**
 * Global Error Handler
 */
app.use(errorHandler);

/**
 * Initialize Database and Cache
 */
const initializeServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();
    logger.info('MongoDB connected');

    // Start Server
    const PORT = config.port;
    const server = app.listen(PORT, () => {
      logger.info(`
        ========================================
        Server started successfully
        ========================================
        Environment: ${config.env}
        Port: ${PORT}
        MongoDB: ${config.mongodb.uri}
        ========================================
      `);
    });

    /**
     * Handle graceful shutdown
     */
    process.on('SIGTERM', async () => {
      logger.info('SIGTERM signal received: closing HTTP server');
      server.close(async () => {
        logger.info('HTTP server closed');
        process.exit(0);
      });
    });

    process.on('SIGINT', async () => {
      logger.info('SIGINT signal received: closing HTTP server');
      server.close(async () => {
        logger.info('HTTP server closed');
        process.exit(0);
      });
    });

    /**
     * Handle uncaught exceptions
     */
    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception:', error);
      process.exit(1);
    });

    /**
     * Handle unhandled promise rejections
     */
    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection at:', promise, 'reason:', reason);
    });
  } catch (error) {
    logger.error('Failed to initialize server:', error.message);
    process.exit(1);
  }
};

/**
 * Start the server
 */
if (require.main === module) {
  initializeServer();
}

module.exports = app;
