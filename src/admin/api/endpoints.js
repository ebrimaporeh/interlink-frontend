import apiClient, { multipartClient } from './client';

// ── AUTH ──────────────────────────────────────────────────────────────
export const authApi = {
  login: (data) => apiClient.post('/auth/login/', data),
  logout: () => apiClient.post('/auth/logout/'),
  me: () => apiClient.get('/auth/profile/'),
};

// ── COURSES ───────────────────────────────────────────────────────────
export const coursesApi = {
  // Categories
  getCategories: (params) => apiClient.get('/courses/categories/', { params }),
  createCategory: (data) => apiClient.post('/courses/categories/', data),
  updateCategory: (id, data) => apiClient.patch(`/courses/categories/${id}/`, data),
  deleteCategory: (id) => apiClient.delete(`/courses/categories/${id}/`),

  // Courses
  getCourses: (params) => apiClient.get('/courses/', { params }),
  createCourse: (data) => multipartClient({ method: 'post', url: '/courses/', data }),
  updateCourse: (id, data) => multipartClient({ method: 'patch', url: `/courses/${id}/`, data }),
  deleteCourse: (id) => apiClient.delete(`/courses/${id}/`),
  getStats: () => apiClient.get('/courses/stats/'),
};

// ── CONTENT — TEAM ────────────────────────────────────────────────────
export const teamApi = {
  getAll: (params) => apiClient.get('/content/team/', { params }),
  create: (data) => multipartClient({ method: 'post', url: '/content/team/', data }),
  update: (id, data) => multipartClient({ method: 'patch', url: `/content/team/${id}/`, data }),
  delete: (id) => apiClient.delete(`/content/team/${id}/`),
};

// ── CONTENT — BLOG ────────────────────────────────────────────────────
export const blogApi = {
  getCategories: (params) => apiClient.get('/content/blog/categories/', { params }),
  createCategory: (data) => apiClient.post('/content/blog/categories/', data),
  updateCategory: (id, data) => apiClient.patch(`/content/blog/categories/${id}/`, data),
  deleteCategory: (id) => apiClient.delete(`/content/blog/categories/${id}/`),

  getPosts: (params) => apiClient.get('/content/blog/', { params }),
  createPost: (data) => multipartClient({ method: 'post', url: '/content/blog/', data }),
  updatePost: (id, data) => multipartClient({ method: 'patch', url: `/content/blog/${id}/`, data }),
  deletePost: (id) => apiClient.delete(`/content/blog/${id}/`),
};

// ── CONTENT — GALLERY ─────────────────────────────────────────────────
export const galleryApi = {
  getCategories: (params) => apiClient.get('/content/gallery/categories/', { params }),
  createCategory: (data) => apiClient.post('/content/gallery/categories/', data),
  updateCategory: (id, data) => apiClient.patch(`/content/gallery/categories/${id}/`, data),
  deleteCategory: (id) => apiClient.delete(`/content/gallery/categories/${id}/`),

  getItems: (params) => apiClient.get('/content/gallery/', { params }),
  createItem: (data) => multipartClient({ method: 'post', url: '/content/gallery/', data }),
  updateItem: (id, data) => multipartClient({ method: 'patch', url: `/content/gallery/${id}/`, data }),
  deleteItem: (id) => apiClient.delete(`/content/gallery/${id}/`),
};

// ── CONTENT — TESTIMONIALS ────────────────────────────────────────────
export const testimonialsApi = {
  getAll: (params) => apiClient.get('/content/testimonials/', { params }),
  create: (data) => multipartClient({ method: 'post', url: '/content/testimonials/', data }),
  update: (id, data) => multipartClient({ method: 'patch', url: `/content/testimonials/${id}/`, data }),
  delete: (id) => apiClient.delete(`/content/testimonials/${id}/`),
};

// ── CONTENT — FAQS ────────────────────────────────────────────────────
export const faqsApi = {
  getAll: (params) => apiClient.get('/content/faqs/', { params }),
  create: (data) => apiClient.post('/content/faqs/', data),
  update: (id, data) => apiClient.patch(`/content/faqs/${id}/`, data),
  delete: (id) => apiClient.delete(`/content/faqs/${id}/`),
};

// ── CONTENT — POLICIES ────────────────────────────────────────────────
export const policiesApi = {
  getCategories: (params) => apiClient.get('/content/policies/categories/', { params }),
  createCategory: (data) => apiClient.post('/content/policies/categories/', data),
  updateCategory: (id, data) => apiClient.patch(`/content/policies/categories/${id}/`, data),
  deleteCategory: (id) => apiClient.delete(`/content/policies/categories/${id}/`),

  getAll: (params) => apiClient.get('/content/policies/', { params }),
  create: (data) => apiClient.post('/content/policies/', data),
  update: (id, data) => apiClient.patch(`/content/policies/${id}/`, data),
  delete: (id) => apiClient.delete(`/content/policies/${id}/`),
};

// ── CONTENT — ABOUT ───────────────────────────────────────────────────
export const aboutApi = {
  get: () => apiClient.get('/content/about/'),
  update: (data) => multipartClient({ method: 'patch', url: '/content/about/', data }),
};

// ── CONTENT — HOMEPAGE ────────────────────────────────────────────────
export const homepageApi = {
  get: () => apiClient.get('/content/homepage/'),
  update: (data) => apiClient.patch('/content/homepage/', data),
};

// ── CONTENT — PARTNERS & ACHIEVEMENTS ────────────────────────────────
export const partnersApi = {
  getAll: (params) => apiClient.get('/content/partners/', { params }),
  create: (data) => multipartClient({ method: 'post', url: '/content/partners/', data }),
  update: (id, data) => multipartClient({ method: 'patch', url: `/content/partners/${id}/`, data }),
  delete: (id) => apiClient.delete(`/content/partners/${id}/`),
};

export const achievementsApi = {
  getAll: (params) => apiClient.get('/content/achievements/', { params }),
  create: (data) => apiClient.post('/content/achievements/', data),
  update: (id, data) => apiClient.patch(`/content/achievements/${id}/`, data),
  delete: (id) => apiClient.delete(`/content/achievements/${id}/`),
};

// ── RESOURCES ─────────────────────────────────────────────────────────
export const resourcesApi = {
  getCategories: (params) => apiClient.get('/resources/categories/', { params }),
  createCategory: (data) => apiClient.post('/resources/categories/', data),
  updateCategory: (id, data) => apiClient.patch(`/resources/categories/${id}/`, data),
  deleteCategory: (id) => apiClient.delete(`/resources/categories/${id}/`),

  getAll: (params) => apiClient.get('/resources/', { params }),
  create: (data) => multipartClient({ method: 'post', url: '/resources/', data }),
  update: (id, data) => multipartClient({ method: 'patch', url: `/resources/${id}/`, data }),
  delete: (id) => apiClient.delete(`/resources/${id}/`),
  getStats: () => apiClient.get('/resources/stats/'),
};

// ── CONTACT MESSAGES ──────────────────────────────────────────────────
export const contactApi = {
  getAll: (params) => apiClient.get('/contact/messages/', { params }),
  getOne: (id) => apiClient.get(`/contact/messages/${id}/`),
  markRead: (id) => apiClient.patch(`/contact/messages/${id}/mark-read/`),
  markUnread: (id) => apiClient.patch(`/contact/messages/${id}/mark-unread/`),
  delete: (id) => apiClient.delete(`/contact/messages/${id}/`),
  getUnreadCount: () => apiClient.get('/contact/messages/unread-count/'),
};
