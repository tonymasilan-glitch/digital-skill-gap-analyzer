/**
 * Future AI Version 2.0 Integration Stub
 * Offline-First Guarantee: Version 1.0 never invokes external AI APIs.
 * When AI_PROVIDER is configured in V2.0, requests route here via server-side env vars.
 */
function isAiEnabled() {
  return Boolean(process.env.AI_PROVIDER && process.env.AI_PROVIDER !== 'none' && process.env.AI_API_KEY);
}

async function generateCompletion() {
  if (!isAiEnabled()) {
    throw new Error('AI integration is disabled in Offline V1.0 mode.');
  }
  throw new Error('External AI provider adapter not configured.');
}

module.exports = { isAiEnabled, generateCompletion };
