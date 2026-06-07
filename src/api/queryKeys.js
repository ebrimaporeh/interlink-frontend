// Centralized query keys for React Query caching
// This helps with cache invalidation and refetching

export const queryKeys = {
  // Auth
  auth: {
    all: ['auth'],
    me: ['auth', 'me'],
    profile: ['auth', 'profile'],
  },
  
  // Content (Static - 24h cache)
  content: {
    all: ['content'],
    about: ['content', 'about'],
    team: ['content', 'team'],
    teamMember: (id) => ['content', 'team', id],
    policies: ['content', 'policies'],
    policyCategories: ['content', 'policies', 'categories'],
    policyDetail: (id) => ['content', 'policies', id],
    testimonials: ['content', 'testimonials'],
    faqs: ['content', 'faqs'],
    partners: ['content', 'partners'],
    achievements: ['content', 'achievements'],
    homepage: ['content', 'homepage'],
  },
  
  // Gallery (Static - 24h cache)
  gallery: {
    all: ['gallery'],
    categories: ['gallery', 'categories'],
    items: (params) => ['gallery', 'items', params],
    item: (id) => ['gallery', 'item', id],
  },
  
  // Courses (Static - 24h cache)
  courses: {
    all: ['courses'],
    categories: ['courses', 'categories'],
    list: (params) => ['courses', 'list', params],
    detail: (slug) => ['courses', 'detail', slug],
    enrollments: ['courses', 'enrollments'],
    myCourses: ['courses', 'my-courses'],
    stats: ['courses', 'stats'],
  },
  
  // Blog (Semi-static - 1h cache)
  blog: {
    all: ['blog'],
    categories: ['blog', 'categories'],
    list: (params) => ['blog', 'list', params],
    detail: (slug) => ['blog', 'detail', slug],
    related: (slug) => ['blog', 'related', slug],
  },
  
  // Resources (Semi-static - 1h cache)
  resources: {
    all: ['resources'],
    categories: ['resources', 'categories'],
    list: (params) => ['resources', 'list', params],
    detail: (slug) => ['resources', 'detail', slug],
    download: (slug) => ['resources', 'download', slug],
    popularTags: ['resources', 'popular-tags'],
    stats: ['resources', 'stats'],
  },
  
  // Contact (Dynamic - no cache)
  contact: {
    submit: ['contact'],
  },
  
  // Enrollments (Dynamic - 5min cache)
  enrollments: {
    all: ['enrollments'],
    create: ['enrollments', 'create'],
  },
};