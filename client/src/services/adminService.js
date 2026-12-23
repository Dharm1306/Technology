import api from './api';

export const adminService = {
  getDashboard: () => api.get('/admin/dashboard').then((r) => r.data.data),

  // Generic CRUD helpers for any admin collection module
  list: (resource, params = {}) =>
    api.get(`/admin/${resource}`, { params }).then((r) => r.data),
  getById: (resource, id) =>
    api.get(`/admin/${resource}/${id}`).then((r) => r.data.data),
  create: (resource, payload) =>
    api.post(`/admin/${resource}`, payload).then((r) => r.data.data),
  update: (resource, id, payload) =>
    api.patch(`/admin/${resource}/${id}`, payload).then((r) => r.data.data),
  remove: (resource, id) =>
    api.delete(`/admin/${resource}/${id}`).then((r) => r.data),

  // Singleton modules (company, about, footer, settings)
  getSingleton: (resource) =>
    api.get(`/admin/${resource}`).then((r) => r.data.data),
  saveSingleton: (resource, payload) =>
    api.put(`/admin/${resource}`, payload).then((r) => r.data.data),

  // Inquiries & Emails
  replyInquiry: (id, payload) =>
    api.post(`/admin/inquiries/${id}/reply`, payload).then((r) => r.data),
  retryInquiryEmail: (id, target = 'all') =>
    api
      .post(`/admin/inquiries/${id}/retry-email`, { target })
      .then((r) => r.data),
  retryEmailLog: (id) =>
    api.post(`/admin/email-logs/${id}/retry`).then((r) => r.data),

  // Media
  listUnusedMedia: () =>
    api.get('/admin/media/unused').then((r) => r.data.data),
  deleteUnusedMedia: () =>
    api.delete('/admin/media/unused').then((r) => r.data.data),

  // Analytics
  getAnalyticsOverview: () =>
    api.get('/admin/analytics/overview').then((r) => r.data.data),
  getAnalyticsMonthly: (months = 12) =>
    api
      .get('/admin/analytics/monthly', { params: { months } })
      .then((r) => r.data.data),
  getAnalyticsProjects: () =>
    api.get('/admin/analytics/projects').then((r) => r.data.data),
  getAnalyticsPlatforms: () =>
    api.get('/admin/analytics/platforms').then((r) => r.data.data),

  // Notifications
  markNotificationRead: (id) =>
    api.patch(`/admin/notifications/${id}/read`).then((r) => r.data.data),
  markAllNotificationsRead: () =>
    api.patch('/admin/notifications/read-all').then((r) => r.data.data),
};
