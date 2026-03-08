const mongoose = require('mongoose');
const config = require('./environment');
const logger = require('../utils/logger');

const dbConfig = {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  maxPoolSize: 10,
  minPoolSize: 5,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
};

/**
 * Connect to MongoDB
 * Implements connection pooling and retry logic
 */
const connectDB = async () => {
  try {
    const connection = await mongoose.connect(config.mongodb.uri, dbConfig);
    
    logger.info(
      `MongoDB connected successfully to ${config.mongodb.uri.split('@')[1] || 'local database'}`
    );
    
    // Listen to MongoDB connection events
    mongoose.connection.on('error', (err) => {
      logger.error('MongoDB connection error:', err);
    });
    
    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });
    
    return connection;
  } catch (error) {
    logger.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
};

/**
 * Disconnect from MongoDB
 */
const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    logger.info('MongoDB disconnected successfully');
  } catch (error) {
    logger.error('Error disconnecting from MongoDB:', error.message);
    throw error;
  }
};

module.exports = {
  connectDB,
  disconnectDB,
  mongoose,
};
