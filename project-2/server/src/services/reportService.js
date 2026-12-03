const { db } = require('../config/database');
const { getStudentSkillGapAnalysis } = require('./skillGapService');
const { getRecommendationsForStudent } = require('./recommendationService');
const { getActiveRoadmap } = require('./roadmapService');
const { getAssessmentResultDetails } = require('./assessmentService');

function buildFullSkillGapReport(userId) {
  const profile = db
    .prepare(
      `SELECT u.email, sp.*
       FROM users u
       JOIN student_profiles sp ON sp.user_id = u.id
       WHERE u.id = ?`
    )
    .get(userId);

  if (!profile || !profile.selected_career_id) {
    const err = new Error('Please select a target career in your profile before generating a report.');
    err.statusCode = 400;
    throw err;
  }

  const gapAnalysis = getStudentSkillGapAnalysis(userId, profile.selected_career_id);
  const recommendations = getRecommendationsForStudent(userId, profile.selected_career_id);
  const roadmap = getActiveRoadmap(userId, profile.selected_career_id);

  return {
    generated_at: new Date().toISOString(),
    student: {
      full_name: profile.full_name,
      email: profile.email,
      college_name: profile.college_name,
      degree: profile.degree,
      graduation_year: profile.graduation_year
    },
    career: gapAnalysis.career,
    readiness: gapAnalysis.readiness,
    skills: gapAnalysis.skills,
    recommendations: recommendations ? recommendations.recommendations : [],
    roadmap: roadmap || null
  };
}

function buildAssessmentReport(userId, assessmentId) {
  const profile = db
    .prepare(
      `SELECT u.email, sp.full_name, sp.college_name, sp.degree, sp.graduation_year
       FROM users u
       JOIN student_profiles sp ON sp.user_id = u.id
       WHERE u.id = ?`
    )
    .get(userId);

  const details = getAssessmentResultDetails(userId, assessmentId);

  return {
    generated_at: new Date().toISOString(),
    student: profile,
    ...details
  };
}

module.exports = {
  buildFullSkillGapReport,
  buildAssessmentReport
};
