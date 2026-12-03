import { apiRequest } from './api';

export async function registerUser(payload) {
  const res = await apiRequest('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  const data = res?.data || res;
  if (data?.token) {
    localStorage.setItem('token', data.token);
  }
  if (data?.user) {
    localStorage.setItem('user', JSON.stringify(data.user));
  }
  return data;
}

export async function loginUser(credentials) {
  const res = await apiRequest('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  });
  const data = res?.data || res;
  if (data?.token) {
    localStorage.setItem('token', data.token);
  }
  if (data?.user) {
    localStorage.setItem('user', JSON.stringify(data.user));
  }
  return data;
}

export async function fetchCurrentUser() {
  const res = await apiRequest('/api/auth/me');
  return res?.data || res;
}

export const getCurrentUser = fetchCurrentUser;

export async function updateStudentProfile(updates) {
  const res = await apiRequest('/api/profile', {
    method: 'PUT',
    body: JSON.stringify(updates)
  });
  const updatedUser = res?.data || res;
  if (updatedUser && updatedUser.id) {
    localStorage.setItem('user', JSON.stringify(updatedUser));
  }
  return updatedUser;
}

export function logoutUser() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}