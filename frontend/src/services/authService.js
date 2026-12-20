import api, { clearAuthToken, setAuthToken } from './api.js';

export async function register(payload) {
  const { data } = await api.post('/auth/register', payload);
  setAuthToken(data.token);
  return data.user;
}

export async function login(payload) {
  const { data } = await api.post('/auth/login', payload);
  setAuthToken(data.token);
  return data.user;
}

export async function logout() {
  try {
    await api.post('/auth/logout');
  } finally {
    clearAuthToken();
  }
}

export async function fetchMe() {
  const { data } = await api.get('/auth/me');
  return data.user;
}

export async function changePassword(payload) {
  const { data } = await api.put('/auth/password', payload);
  return data;
}
