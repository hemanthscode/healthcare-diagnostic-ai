const logger = require('../utils/logger');

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  logger.error('Unhandled error', {
    message: err.message,
    stack: err.stack,
  });

  const status = err.statusCode || 500;
  const message =
    err.isOperational || status < 500
      ? err.message
      : 'Something went wrong. Please try again.';

  res.status(status).json({
    message,
  });
}

module.exports = { errorHandler };
