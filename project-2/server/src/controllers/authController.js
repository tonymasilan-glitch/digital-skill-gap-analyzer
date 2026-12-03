const bcrypt = require('bcryptjs');
const { db } = require('../config/database');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { isValidEmail, isStrongPassword, sanitizeString } = require('../utils/validators');
const { ensureCsrfToken } = require('../middleware/csrfMiddleware');

function getAuthenticatedUserPayload(userId) {
  return db
    .prepare(
      `SELECT
        u.id,
        u.email,
        u.created_at,
        sp.full_name,
        sp.college_name,
        sp.degree,
        sp.graduation_year,
        sp.selected_career_id,
        sp.bio,
        c.title AS selected_career_title
      FROM users u
      JOIN student_profiles sp ON sp.user_id = u.id
      LEFT JOIN careers c ON c.id = sp.selected_career_id
      WHERE u.id = ?`
    )
    .get(userId);
}

async function register(req, res, next) {
  try {
    const fullName = sanitizeString(req.body.full_name, 120);
    const email = sanitizeString(req.body.email, 150).toLowerCase();
    const password = req.body.password;
    const collegeName = sanitizeString(req.body.college_name, 150);
    const degree = sanitizeString(req.body.degree || 'BCA', 80);
    const graduationYear = req.body.graduation_year ? Number(req.body.graduation_year) : null;
    const selectedCareerId = req.body.selected_career_id ? Number(req.body.selected_career_id) : 1;

    if (!fullName || fullName.length < 2) {
      return sendError(res, 'Full name must be at least 2 characters.', 400);
    }
    if (!isValidEmail(email)) {
      return sendError(res, 'Please enter a valid email address.', 400);
    }
    if (!isStrongPassword(password)) {
      return sendError(res, 'Password must be at least 8 characters long.', 400);
    }

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return sendError(res, 'An account with this email already exists.', 409);
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const createUserTx = db.transaction(() => {
      const userInfo = db
        .prepare('INSERT INTO users (email, password_hash) VALUES (?, ?)')
        .run(email, passwordHash);
      const newUserId = Number(userInfo.lastInsertRowid);

      const validCareer = db.prepare('SELECT id FROM careers WHERE id = ?').get(selectedCareerId);
      const careerToAssign = validCareer ? validCareer.id : 1;

      db.prepare(
        `INSERT INTO student_profiles (user_id, full_name, college_name, degree, graduation_year, selected_career_id)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).run(newUserId, fullName, collegeName, degree, graduationYear, careerToAssign);

      return newUserId;
    });

    const userId = createUserTx();

    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.userId = userId;
      const csrfToken = ensureCsrfToken(req);
      const user = getAuthenticatedUserPayload(userId);
      return sendSuccess(res, { user, csrfToken }, 'Registration successful.', 201);
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const email = sanitizeString(req.body.email, 150).toLowerCase();
    const password = req.body.password;

    if (!isValidEmail(email) || typeof password !== 'string' || !password) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    const userRecord = db.prepare('SELECT id, password_hash FROM users WHERE email = ?').get(email);
    if (!userRecord) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    const isMatch = await bcrypt.compare(password, userRecord.password_hash);
    if (!isMatch) {
      return sendError(res, 'Invalid email or password.', 401);
    }

    req.session.regenerate((err) => {
      if (err) return next(err);
      req.session.userId = userRecord.id;
      const csrfToken = ensureCsrfToken(req);
      const user = getAuthenticatedUserPayload(userRecord.id);
      return sendSuccess(res, { user, csrfToken }, 'Login successful.');
    });
  } catch (err) {
    next(err);
  }
}

function logout(req, res, next) {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('dsga.sid');
    return sendSuccess(res, {}, 'Logged out successfully.');
  });
}

function getMe(req, res) {
  if (!req.session || !req.session.userId) {
    return sendError(res, 'Not authenticated.', 401);
  }
  const csrfToken = ensureCsrfToken(req);
  const user = getAuthenticatedUserPayload(req.session.userId);
  if (!user) {
    return sendError(res, 'User account not found.', 404);
  }
  return sendSuccess(res, { user, csrfToken }, 'Authenticated session active.');
}

module.exports = {
  register,
  login,
  logout,
  getMe
};
