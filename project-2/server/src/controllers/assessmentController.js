const { db } = require('../config/database');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const assessmentService = require('../services/assessmentService');

function getAssessmentOverview(req, res) {
  const profile = db
    .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
    .get(req.userId);

  const careerId = req.query.career_id
    ? Number(req.query.career_id)
    : profile?.selected_career_id || 1;

  const career = db.prepare('SELECT * FROM careers WHERE id = ?').get(careerId);
  if (!career) {
    return sendError(res, 'Career not found.', 404);
  }

  const skills = db
    .prepare(
      `SELECT
        s.id AS skill_id,
        s.name AS skill_name,
        s.category,
        cs.required_proficiency,
        cs.importance_weight,
        COUNT(q.id) AS question_count
      FROM career_skills cs
      JOIN skills s ON s.id = cs.skill_id
      LEFT JOIN questions q ON q.skill_id = s.id
      WHERE cs.career_id = ?
      GROUP BY s.id
      ORDER BY cs.importance_weight DESC`
    )
    .all(careerId);

  return sendSuccess(res, { career, skills });
}

function startAssessment(req, res, next) {
  try {
    const profile = db
      .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
      .get(req.userId);

    const careerId = req.body.career_id
      ? Number(req.body.career_id)
      : profile?.selected_career_id;

    if (!careerId) {
      return sendError(res, 'Please select a career path first.', 400);
    }

    const skillIds = Array.isArray(req.body.skill_ids) ? req.body.skill_ids : null;
    const sessionData = assessmentService.startAssessment(req.userId, careerId, skillIds);
    return sendSuccess(res, sessionData, 'Assessment started.', 201);
  } catch (err) {
    next(err);
  }
}

function getQuestions(req, res, next) {
  try {
    const assessmentId = Number(req.params.id);
    const data = assessmentService.getAssessmentQuestions(req.userId, assessmentId);
    return sendSuccess(res, data);
  } catch (err) {
    next(err);
  }
}

function submitAssessment(req, res, next) {
  try {
    const assessmentId = Number(req.params.id);
    const { answers } = req.body;
    const result = assessmentService.submitAssessment(req.userId, assessmentId, answers);
    return sendSuccess(res, result, 'Assessment submitted and evaluated.');
  } catch (err) {
    next(err);
  }
}

function getHistory(req, res) {
  const history = assessmentService.getAssessmentHistory(req.userId);
  return sendSuccess(res, { history });
}

function getResultById(req, res, next) {
  try {
    const assessmentId = Number(req.params.id);
    const result = assessmentService.getAssessmentResultDetails(req.userId, assessmentId);
    return sendSuccess(res, result);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAssessmentOverview,
  startAssessment,
  getQuestions,
  submitAssessment,
  getHistory,
  getResultById
};
