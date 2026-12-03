const { db } = require('../config/database');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const { getStudentSkillGapAnalysis } = require('../services/skillGapService');

function getSkillGap(req, res) {
  const profile = db
    .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
    .get(req.userId);

  const careerId = req.query.career_id
    ? Number(req.query.career_id)
    : profile?.selected_career_id;

  if (!careerId) {
    return sendError(res, 'No target career selected.', 400);
  }

  const analysis = getStudentSkillGapAnalysis(req.userId, careerId);
  if (!analysis) {
    return sendError(res, 'Career not found.', 404);
  }

  return sendSuccess(res, analysis);
}

function getCareerReadiness(req, res) {
  const profile = db
    .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
    .get(req.userId);

  const careerId = req.query.career_id
    ? Number(req.query.career_id)
    : profile?.selected_career_id;

  if (!careerId) {
    return sendError(res, 'No target career selected.', 400);
  }

  const analysis = getStudentSkillGapAnalysis(req.userId, careerId);
  if (!analysis) {
    return sendError(res, 'Career not found.', 404);
  }

  return sendSuccess(res, {
    career: analysis.career,
    readiness: analysis.readiness
  });
}

module.exports = {
  getSkillGap,
  getCareerReadiness
};
