const { isAiEnabled } = require('./aiProvider');

async function analyzeResumeAgainstCareer() {
  if (!isAiEnabled()) {
    return {
      source: 'offline_fallback',
      message: 'Resume AI analysis is reserved for Version 2.0.'
    };
  }
  return { source: 'ai_v2' };
}

module.exports = { analyzeResumeAgainstCareer };
