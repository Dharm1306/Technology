import api from './api';

export const loginAdmin = async (credentials) => {
  const res = await api.post('/admin/auth/login', credentials);
  return res.data.data;
};

export const logoutAdmin = async () => {
  const res = await api.post('/admin/auth/logout');
  return res.data;
};

export const fetchAdminProfile = async () => {
  const res = await api.get('/admin/auth/me');
  return res.data.data;
};

export const updateAdminProfile = async (payload) => {
  const res = await api.patch('/admin/auth/me', payload);
  return res.data.data;
};

export const changeAdminPassword = async (payload) => {
  const res = await api.patch('/admin/auth/change-password', payload);
  return res.data.data;
};
