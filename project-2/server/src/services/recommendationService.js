const { db } = require('../config/database');
const { getStudentSkillGapAnalysis } = require('./skillGapService');

function determineTargetDifficulty(currentProficiency) {
  if (currentProficiency === null || currentProficiency < 45) return 'beginner';
  if (currentProficiency < 75) return 'intermediate';
  return 'advanced';
}

function getRecommendationsForStudent(userId, careerId) {
  const analysis = getStudentSkillGapAnalysis(userId, careerId);
  if (!analysis) return null;

  const resourceStmt = db.prepare(
    'SELECT * FROM learning_resources WHERE skill_id = ? ORDER BY id ASC'
  );

  const recommendations = [];

  for (const skill of analysis.skills) {
    // Recommend for skills that are Not Assessed, Needs Improvement, or Major Skill Gap
    if (skill.status === 'Requirement Met') continue;

    const targetDifficulty = determineTargetDifficulty(skill.current_proficiency);
    const allResources = resourceStmt.all(skill.skill_id);

    // Sort resources so targetDifficulty appears first
    const rankedResources = [...allResources].sort((a, b) => {
      const aMatch = a.difficulty === targetDifficulty ? 0 : 1;
      const bMatch = b.difficulty === targetDifficulty ? 0 : 1;
      return aMatch - bMatch;
    });

    recommendations.push({
      skill_id: skill.skill_id,
      skill_name: skill.skill_name,
      category: skill.category,
      status: skill.status,
      current_proficiency: skill.current_proficiency,
      required_proficiency: skill.required_proficiency,
      skill_gap: skill.skill_gap,
      priority_score: skill.priority_score,
      prerequisite_skill_name: skill.prerequisite_skill_name,
      recommended_difficulty: targetDifficulty,
      resources: rankedResources
    });
  }

  return {
    career: analysis.career,
    readiness: analysis.readiness,
    recommendations
  };
}

module.exports = {
  determineTargetDifficulty,
  getRecommendationsForStudent
};
