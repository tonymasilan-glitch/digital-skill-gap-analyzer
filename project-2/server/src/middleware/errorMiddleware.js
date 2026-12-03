const { sendError } = require('../utils/responseHandler');

function notFoundHandler(req, res) {
  return sendError(res, `API endpoint not found: ${req.method} ${req.originalUrl}`, 404);
}

function errorHandler(err, req, res, next) {
  console.error('[Server Error]:', err);
  const statusCode = err.statusCode || 500;
  const message =
    process.env.NODE_ENV === 'production' && statusCode === 500
      ? 'Internal server error'
      : err.message || 'Internal server error';
  return sendError(res, message, statusCode);
}

module.exports = {
  notFoundHandler,
  errorHandler
};
