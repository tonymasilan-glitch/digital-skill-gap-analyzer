const { db } = require('../config/database');
const { sendSuccess } = require('../utils/responseHandler');
const { getStudentSkillGapAnalysis } = require('../services/skillGapService');
const { getActiveRoadmap } = require('../services/roadmapService');
const { getAssessmentHistory } = require('../services/assessmentService');

function getProgressOverview(req, res) {
  const profile = db
    .prepare('SELECT selected_career_id FROM student_profiles WHERE user_id = ?')
    .get(req.userId);

  const careerId = req.query.career_id
    ? Number(req.query.career_id)
    : profile?.selected_career_id || 1;

  const analysis = getStudentSkillGapAnalysis(req.userId, careerId);
  const roadmap = getActiveRoadmap(req.userId, careerId);
  const history = getAssessmentHistory(req.userId);

  const readinessTimeline = db
    .prepare(
      `SELECT id, readiness_score, coverage_percentage, skills_met_count, skills_gap_count, recorded_at
       FROM student_progress
       WHERE user_id = ? AND career_id = ?
       ORDER BY recorded_at ASC, id ASC`
    )
    .all(req.userId, careerId);

  // Skill progression across attempts for each required skill
  const skillTrends = db
    .prepare(
      `SELECT
        ar.skill_id,
        s.name AS skill_name,
        ar.proficiency_percentage,
        ar.created_at,
        ar.assessment_id
      FROM assessment_results ar
      JOIN skills s ON s.id = ar.skill_id
      WHERE ar.user_id = ?
      ORDER BY ar.created_at ASC, ar.id ASC`
    )
    .all(req.userId);

  return sendSuccess(res, {
    career: analysis ? analysis.career : null,
    readiness: analysis ? analysis.readiness : null,
    skills: analysis ? analysis.skills : [],
    roadmap_summary: roadmap ? roadmap.summary : null,
    total_assessments: history.length,
    readiness_timeline: readinessTimeline,
    skill_trends: skillTrends
  });
}

function getProgressHistory(req, res) {
  const rows = db
    .prepare(
      `SELECT sp.*, c.title AS career_title
       FROM student_progress sp
       JOIN careers c ON c.id = sp.career_id
       WHERE sp.user_id = ?
       ORDER BY sp.recorded_at DESC, sp.id DESC`
    )
    .all(req.userId);

  return sendSuccess(res, { progress_history: rows });
}

module.exports = {
  getProgressOverview,
  getProgressHistory
};
