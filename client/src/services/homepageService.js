import api from './api';

export const fetchHomepage = async () => {
  const res = await api.get('/homepage');
  return res.data.data;
};

export const trackAnalyticsEvent = async (payload) => {
  try {
    await api.post('/public/analytics/track', payload);
  } catch {
    // Non-blocking analytics failure
  }
};

export const fetchPublicSeo = async (pageKey) => {
  const res = await api.get(`/public/seo/${pageKey}`);
  return res.data.data;
};

export const fetchPublicResource = async (endpoint, params = {}) => {
  const res = await api.get(`/public/${endpoint}`, { params });
  return res.data;
};

export const trackPlatformClick = async (platformId) => {
  const res = await api.post(`/public/platforms/${platformId}/click`);
  return res.data.data;
};
