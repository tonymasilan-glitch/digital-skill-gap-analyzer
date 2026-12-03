const { db } = require('../config/database');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { sanitizeString } = require('../utils/validators');

function getProfile(req, res) {
  const profile = db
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
        sp.updated_at,
        c.title AS selected_career_title
      FROM users u
      JOIN student_profiles sp ON sp.user_id = u.id
      LEFT JOIN careers c ON c.id = sp.selected_career_id
      WHERE u.id = ?`
    )
    .get(req.userId);

  if (!profile) {
    return sendError(res, 'Student profile not found.', 404);
  }

  return sendSuccess(res, { profile });
}

function updateProfile(req, res) {
  const fullName = sanitizeString(req.body.full_name, 120);
  const collegeName = sanitizeString(req.body.college_name, 150);
  const degree = sanitizeString(req.body.degree, 80);
  const bio = sanitizeString(req.body.bio, 500);
  const graduationYear = req.body.graduation_year ? Number(req.body.graduation_year) : null;
  const selectedCareerId = req.body.selected_career_id ? Number(req.body.selected_career_id) : null;

  if (!fullName || fullName.length < 2) {
    return sendError(res, 'Full name is required (minimum 2 characters).', 400);
  }

  if (graduationYear && (graduationYear < 2000 || graduationYear > 2035)) {
    return sendError(res, 'Graduation year must be between 2000 and 2035.', 400);
  }

  if (selectedCareerId) {
    const career = db.prepare('SELECT id FROM careers WHERE id = ?').get(selectedCareerId);
    if (!career) {
      return sendError(res, 'Selected career does not exist.', 400);
    }
  }

  db.prepare(
    `UPDATE student_profiles
     SET full_name = ?,
         college_name = ?,
         degree = ?,
         graduation_year = ?,
         selected_career_id = COALESCE(?, selected_career_id),
         bio = ?,
         updated_at = CURRENT_TIMESTAMP
     WHERE user_id = ?`
  ).run(fullName, collegeName, degree, graduationYear, selectedCareerId, bio, req.userId);

  return getProfile(req, res);
}

module.exports = {
  getProfile,
  updateProfile
};
