const crypto = require('crypto');
const { sendError } = require('../utils/responseHandler');

function ensureCsrfToken(req) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }
  return req.session.csrfToken;
}

function csrfProtection(req, res, next) {
  const safeMethods = ['GET', 'HEAD', 'OPTIONS'];
  if (safeMethods.includes(req.method)) {
    return next();
  }

  // Allow initial login and registration before a session exists
  if (
    req.originalUrl === '/api/auth/login' ||
    req.originalUrl === '/api/auth/register' ||
    req.path === '/auth/login' ||
    req.path === '/auth/register'
  ) {
    return next();
  }

  const clientToken = req.headers['x-csrf-token'];
  const sessionToken = req.session ? req.session.csrfToken : null;

  if (!sessionToken || !clientToken || clientToken !== sessionToken) {
    return sendError(res, 'Invalid or missing CSRF security token.', 403);
  }

  next();
}

module.exports = {
  ensureCsrfToken,
  csrfProtection
};
