const { isAiEnabled } = require('./aiProvider');

async function generateSkillMcqs({ skillName, difficulty = 'intermediate', count = 5 }) {
  if (!isAiEnabled()) {
    return {
      source: 'offline_fallback',
      message: 'Using local SQLite preloaded question bank.',
      questions: []
    };
  }
  return { source: 'ai_v2', skillName, difficulty, count, questions: [] };
}

module.exports = { generateSkillMcqs };
