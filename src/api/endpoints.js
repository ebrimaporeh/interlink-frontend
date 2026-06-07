import apiClient from './client';

// ============================================
// AUTH ENDPOINTS
// ============================================
export const authApi = {
  register: (data) => apiClient.post('/auth/register/', data),
  login: (data) => apiClient.post('/auth/login/', data),
  logout: () => apiClient.post('/auth/logout/'),
  getMe: () => apiClient.get('/auth/profile/'),
  updateProfile: (data) => apiClient.put('/auth/profile/', data),
  changePassword: (data) => apiClient.post('/auth/change-password/', data),
  resetPassword: (data) => apiClient.post('/auth/reset-password/', data),
  resetPasswordConfirm: (data) => apiClient.post('/auth/reset-password/confirm/', data),
};

// ============================================
// CONTENT ENDPOINTS (About, Team, Policies, etc.)
// ============================================
export const contentApi = {
  // About Page
  getAbout: () => apiClient.get('/content/about/'),
  
  // Team Members
  getTeam: () => apiClient.get('/content/team/'),
  getTeamMember: (id) => apiClient.get(`/content/team/${id}/`),
  
  // Policies
  getPolicyCategories: () => apiClient.get('/content/policies/categories/'),
  getPolicies: (params) => apiClient.get('/content/policies/', { params }),
  getPolicyDetail: (id) => apiClient.get(`/content/policies/${id}/`),
  
  // Testimonials
  getTestimonials: (params) => apiClient.get('/content/testimonials/', { params }),
  
  // FAQs
  getFAQs: (params) => apiClient.get('/content/faqs/', { params }),
  
  // Partners
  getPartners: () => apiClient.get('/content/partners/'),
  
  // Achievements
  getAchievements: () => apiClient.get('/content/achievements/'),
  
  // Homepage Data
  getHomepage: () => apiClient.get('/content/homepage/'),
};

// ============================================
// GALLERY ENDPOINTS
// ============================================
export const galleryApi = {
  getCategories: () => apiClient.get('/content/gallery/categories/'),
  getGalleryItems: (params) => apiClient.get('/content/gallery/', { params }),
  getGalleryItem: (id) => apiClient.get(`/content/gallery/${id}/`),
  likeGalleryItem: (id) => apiClient.post(`/content/gallery/${id}/like/`),
};

// ============================================
// COURSES ENDPOINTS
// ============================================
export const coursesApi = {
  getCategories: () => apiClient.get('/courses/categories/'),
  getCourses: (params) => apiClient.get('/courses/', { params }),
  getCourseDetail: (slug) => apiClient.get(`/courses/${slug}/`),
  getCourseModules: (courseSlug) => apiClient.get(`/courses/${courseSlug}/modules/`),
  getEnrollments: () => apiClient.get('/courses/enrollments/'),
  getMyCourses: () => apiClient.get('/courses/my-courses/'),
  enroll: (data) => apiClient.post('/courses/enrollments/', data),
  updateEnrollment: (id, data) => apiClient.patch(`/courses/enrollments/${id}/`, data),
  getCourseReviews: (courseSlug) => apiClient.get(`/courses/${courseSlug}/reviews/`),
  addReview: (courseSlug, data) => apiClient.post(`/courses/${courseSlug}/reviews/`, data),
  getCourseStats: () => apiClient.get('/courses/stats/'),
};

// ============================================
// BLOG ENDPOINTS
// ============================================
export const blogApi = {
  getCategories: () => apiClient.get('/content/blog/categories/'),
  getPosts: (params) => apiClient.get('/content/blog/', { params }),
  getPostDetail: (slug) => apiClient.get(`/content/blog/${slug}/`),
  likePost: (slug) => apiClient.post(`/content/blog/${slug}/like/`),
  getRelatedPosts: (slug) => apiClient.get(`/content/blog/${slug}/related/`),
};

// ============================================
// RESOURCES ENDPOINTS
// ============================================
export const resourcesApi = {
  getCategories: () => apiClient.get('/resources/categories/'),
  getResources: (params) => apiClient.get('/resources/', { params }),
  getResourceDetail: (slug) => apiClient.get(`/resources/${slug}/`),
  downloadResource: (slug) => apiClient.get(`/resources/${slug}/download/`, { responseType: 'blob' }),
  rateResource: (slug, data) => apiClient.post(`/resources/${slug}/rate/`, data),
  likeResource: (slug) => apiClient.post(`/resources/${slug}/like/`),
  getBookmarks: () => apiClient.get('/resources/bookmarks/'),
  addBookmark: (resourceId) => apiClient.post('/resources/bookmarks/', { resource: resourceId }),
  removeBookmark: (resourceId) => apiClient.delete(`/resources/bookmarks/${resourceId}/`),
  getPopularTags: () => apiClient.get('/resources/tags/popular/'),
  getResourceStats: () => apiClient.get('/resources/stats/'),
  searchResources: (query) => apiClient.get('/resources/search/', { params: { q: query } }),
  getTrendingResources: () => apiClient.get('/resources/trending/'),
};

// ============================================
// CONTACT ENDPOINTS
// ============================================
export const contactApi = {
  submitContact: (data) => apiClient.post('/contact/submit/', data),
};