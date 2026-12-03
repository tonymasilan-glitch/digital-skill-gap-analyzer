const { db } = require('../config/database');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { getRecommendationsForStudent } = require('../services/recommendationService');

function getRecommendations(req, res) {
  const profile = db
    .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
    .get(req.userId);

  const careerId = req.query.career_id
    ? Number(req.query.career_id)
    : profile?.selected_career_id;

  if (!careerId) {
    return sendError(res, 'No target career selected.', 400);
  }

  const data = getRecommendationsForStudent(req.userId, careerId);
  if (!data) {
    return sendError(res, 'Career not found.', 404);
  }

  return sendSuccess(res, data);
}

module.exports = {
  getRecommendations
};
