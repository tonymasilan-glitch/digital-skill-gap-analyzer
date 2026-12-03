import { apiRequest } from './api';

export async function fetchLearningRoadmap() {
  const res = await apiRequest('/api/roadmap');
  return res?.data || res;
}

export const getLearningRoadmap = fetchLearningRoadmap;
export const fetchActiveRoadmap = fetchLearningRoadmap;
export const fetchRoadmap = fetchLearningRoadmap;
export const generateRoadmap = fetchLearningRoadmap;

export async function toggleRoadmapStep(stepId, completed) {
  const res = await apiRequest(`/api/roadmap/${stepId}`, {
    method: 'PUT',
    body: JSON.stringify({ completed })
  });
  return res?.data || res;
}

export const updateRoadmapStep = toggleRoadmapStep;
export const updateRoadmapTaskProgress = toggleRoadmapStep;
export const completeRoadmapStep = (stepId) => toggleRoadmapStep(stepId, true);

export async function fetchLearningResources(skillId) {
  const query = skillId ? `?skillId=${skillId}` : '';
  const res = await apiRequest(`/api/resources${query}`);
  return res?.data || res;
}

export const fetchResources = fetchLearningResources;
export const fetchAllResources = fetchLearningResources;
export const getLearningResources = fetchLearningResources;

export async function fetchProgressSummary() {
  const res = await apiRequest('/api/progress');
  return res?.data || res;
}

export const fetchProgress = fetchProgressSummary;
export const fetchProgressOverview = fetchProgressSummary;

export async function fetchReportData() {
  const res = await apiRequest('/api/report');
  return res?.data || res;
}

export const fetchFullReport = fetchReportData;
export const fetchReportOverview = fetchReportData;
export const generateReport = fetchReportData;