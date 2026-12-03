import { apiRequest } from './api';

export async function fetchCareers() {
  const res = await apiRequest('/api/careers');
  return res.data;
}

export const fetchAllCareers = fetchCareers;

export async function fetchCareerById(id) {
  const res = await apiRequest(`/api/careers/${id}`);
  return res.data;
}

export const fetchCareerDetails = fetchCareerById;

export async function selectTargetCareer(careerId) {
  const res = await apiRequest('/api/profile', {
    method: 'PUT',
    body: JSON.stringify({ selected_career_id: Number(careerId) })
  });
  return res.data;
}