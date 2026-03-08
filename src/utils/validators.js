const Joi = require('joi');

/**
 * User validation schemas
 */
const userSchemas = {
  create: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/).required(),
    role: Joi.string().valid('user', 'admin').default('user'),
  }),
  
  update: Joi.object({
    name: Joi.string().min(2).max(100),
    email: Joi.string().email(),
    role: Joi.string().valid('user', 'admin'),
  }).min(1),
  
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),
};

/**
 * Product validation schemas
 */
const productSchemas = {
  create: Joi.object({
    name: Joi.string().min(3).max(200).required(),
    description: Joi.string().max(1000),
    price: Joi.number().positive().required(),
    category: Joi.string().required(),
    stock: Joi.number().integer().min(0).required(),
    sku: Joi.string().max(50),
  }),
  
  update: Joi.object({
    name: Joi.string().min(3).max(200),
    description: Joi.string().max(1000),
    price: Joi.number().positive(),
    category: Joi.string(),
    stock: Joi.number().integer().min(0),
    sku: Joi.string().max(50),
  }).min(1),
  
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    category: Joi.string(),
    sort: Joi.string(),
  }),
};

/**
 * Validate request body/query against schema
 */
const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const messages = error.details.map(d => ({
      field: d.path.join('.'),
      message: d.message,
    }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: messages,
    });
  }

  req.validatedBody = value;
  next();
};

/**
 * Validate query parameters
 */
const validateQuery = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.query, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const messages = error.details.map(d => ({
      field: d.path.join('.'),
      message: d.message,
    }));
    return res.status(400).json({
      success: false,
      message: 'Query validation failed',
      errors: messages,
    });
  }

  req.validatedQuery = value;
  next();
};

module.exports = {
  userSchemas,
  productSchemas,
  validate,
  validateQuery,
};
