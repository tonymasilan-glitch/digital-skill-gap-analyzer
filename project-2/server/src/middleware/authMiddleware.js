const { sendError } = require('../utils/responseHandler');

function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return sendError(res, 'Authentication required. Please log in.', 401);
  }
  req.userId = req.session.userId;
  next();
}

module.exports = { requireAuth };
