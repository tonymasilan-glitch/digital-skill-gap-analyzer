const { isAiEnabled } = require('./aiProvider');

async function enhanceRoadmapWithAi() {
  if (!isAiEnabled()) {
    return {
      source: 'offline_fallback',
      message: 'Rule-based offline roadmap engine active.'
    };
  }
  return { source: 'ai_v2' };
}

module.exports = { enhanceRoadmapWithAi };
