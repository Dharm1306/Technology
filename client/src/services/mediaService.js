import api from './api';

export const uploadMediaFile = async (file, { folder = 'general', altText = '', tags = '' } = {}) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  if (altText) formData.append('altText', altText);
  if (tags) formData.append('tags', tags);

  const res = await api.post('/admin/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.data;
};

export const uploadMultipleMediaFiles = async (files, { folder = 'general', altText = '' } = {}) => {
  const formData = new FormData();
  Array.from(files).forEach((f) => formData.append('files', f));
  formData.append('folder', folder);
  if (altText) formData.append('altText', altText);

  const res = await api.post('/admin/media/upload-multiple', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data.data;
};
