import api from './api';

export const fetchServices = async (params = {}) => {
  const res = await api.get('/public/services', { params });
  return res.data;
};

export const fetchServiceBySlug = async (slug) => {
  const res = await api.get(`/public/services/${slug}`);
  return res.data.data;
};
