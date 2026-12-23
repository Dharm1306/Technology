const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const compression = require('compression');
const cookieParser = require('cookie-parser');

const { env } = require('./config/env');
const apiRoutes = require('./routes');
const { sanitizeRequest } = require('./middleware/sanitize');
const { generalApiLimiter } = require('./middleware/rateLimiter');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Trust reverse proxy headers (Render, Nginx, Cloudflare)
app.set('trust proxy', env.trustProxy);

// Security HTTP headers
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients (Postman, curl, mobile apps, server-to-server)
      if (!origin) return callback(null, true);
      if (env.corsOrigins.includes('*') || env.corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`Origin ${origin} not allowed by CORS`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  })
);

// Logging
if (!env.isTest) {
  app.use(morgan(env.isProduction ? 'combined' : 'dev'));
}

// Body parsers & compression
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(cookieParser());

// NoSQL injection sanitization
app.use(sanitizeRequest);

// Global rate limiting on API prefix
app.use(env.apiPrefix, generalApiLimiter);

// Root probe
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'ANJORA TECHNOLOGIES Backend API',
    version: '1.0.0',
    health: `${env.apiPrefix}/health`,
  });
});

// Mount v1 API routes
app.use(env.apiPrefix, apiRoutes);

// 404 & centralized error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
