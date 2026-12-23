import api from './api';

export const fetchProjects = async (params = {}) => {
  const res = await api.get('/public/projects', { params });
  return res.data;
};

export const fetchProjectBySlug = async (slug) => {
  const res = await api.get(`/public/projects/${slug}`);
  return res.data.data;
};
