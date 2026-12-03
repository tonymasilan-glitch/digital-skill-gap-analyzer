import { apiRequest } from './api';

export async function fetchSkillGapAnalysis() {
  const res = await apiRequest('/api/skill-gap');
  return res?.data || res;
}

export const getSkillGapAnalysis = fetchSkillGapAnalysis;
export const fetchSkillGap = fetchSkillGapAnalysis;

export async function fetchRecommendations() {
  const res = await apiRequest('/api/roadmap');
  const data = res?.data || res;
  return data?.steps || [];
}

export const getRecommendations = fetchRecommendations;

export async function fetchProgressOverview() {
  const res = await apiRequest('/api/progress');
  return res?.data || res;
}

export const getProgressOverview = fetchProgressOverview;
export const fetchProgressSummary = fetchProgressOverview;

export async function fetchSkillGapReport() {
  const res = await apiRequest('/api/report');
  return res?.data || res;
}

export const fetchReportOverview = fetchSkillGapReport;
export const fetchFullReport = fetchSkillGapReport;
export const fetchReportData = fetchSkillGapReport;
export const generateReport = fetchSkillGapReport;