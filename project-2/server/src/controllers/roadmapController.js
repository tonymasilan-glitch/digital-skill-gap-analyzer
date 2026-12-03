const { db } = require('../config/database');
const { sendSuccess, sendError } = require('../utils/responseHandler');
const roadmapService = require('../services/roadmapService');

function getRoadmap(req, res) {
  const profile = db
    .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
    .get(req.userId);

  const careerId = req.query.career_id
    ? Number(req.query.career_id)
    : profile?.selected_career_id;

  if (!careerId) {
    return sendError(res, 'No target career selected.', 400);
  }

  const roadmap = roadmapService.getActiveRoadmap(req.userId, careerId);
  return sendSuccess(res, { roadmap });
}

function generateRoadmap(req, res, next) {
  try {
    const profile = db
      .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
      .get(req.userId);

    const careerId = req.body.career_id
      ? Number(req.body.career_id)
      : profile?.selected_career_id;

    if (!careerId) {
      return sendError(res, 'No target career selected.', 400);
    }

    const roadmap = roadmapService.generatePersonalizedRoadmap(req.userId, careerId);
    return sendSuccess(res, { roadmap }, 'Personalized learning roadmap generated.', 201);
  } catch (err) {
    next(err);
  }
}

function updateTask(req, res, next) {
  try {
    const taskId = Number(req.params.id);
    const { status, completion_percentage } = req.body;

    const validStatuses = ['pending', 'in_progress', 'completed'];
    if (status && !validStatuses.includes(status)) {
      return sendError(res, 'Invalid task status.', 400);
    }

    if (
      completion_percentage !== undefined &&
      (Number(completion_percentage) < 0 || Number(completion_percentage) > 100)
    ) {
      return sendError(res, 'Completion percentage must be between 0 and 100.', 400);
    }

    const updated = roadmapService.updateRoadmapTask(req.userId, taskId, {
      status,
      completion_percentage
    });

    return sendSuccess(res, { task: updated }, 'Roadmap task updated.');
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getRoadmap,
  generateRoadmap,
  updateTask
};
