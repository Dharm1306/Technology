import api from './api';

export const submitInquiry = async (payload) => {
  const res = await api.post('/public/inquiries', payload);
  return res.data;
};
