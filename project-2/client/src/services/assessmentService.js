import { apiRequest } from './api';

export async function fetchAssessmentOverview(careerId) {
  const query = careerId ? `?careerId=${careerId}` : '';
  const [assessRes, historyRes] = await Promise.all([
    apiRequest(`/api/assessments${query}`),
    apiRequest('/api/assessments/history')
  ]);
  const assessData = assessRes?.data || assessRes;
  const history = historyRes?.data || historyRes || [];
  return {
    ...assessData,
    history,
    attempts_count: Array.isArray(history) ? history.length : 0,
    latest_attempt: Array.isArray(history) && history.length > 0 ? history[0] : null
  };
}

export const getAssessmentOverview = fetchAssessmentOverview;

export async function startNewAssessment(careerId) {
  const query = careerId ? `?careerId=${careerId}` : '';
  const res = await apiRequest(`/api/assessments${query}`);
  const data = res?.data || res;
  return {
    attempt_id: Date.now(),
    career: data.career,
    questions: data.questions || [],
    total_questions: (data.questions || []).length
  };
}

export const fetchAssessmentQuestions = startNewAssessment;
export const getAssessmentQuestions = startNewAssessment;
export const fetchQuestions = startNewAssessment;

export async function submitAssessment(payload) {
  const res = await apiRequest('/api/assessments/submit', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return res?.data || res;
}

export const submitAssessmentAnswers = submitAssessment;

export async function fetchAssessmentHistory() {
  const res = await apiRequest('/api/assessments/history');
  return res?.data || res;
}

export async function fetchAssessmentResultById(id) {
  const res = await apiRequest(`/api/assessments/results/${id}`);
  return res?.data || res;
}

export const fetchAssessmentResult = fetchAssessmentResultById;
export const getAssessmentResult = fetchAssessmentResultById;