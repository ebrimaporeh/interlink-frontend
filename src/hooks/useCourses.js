import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { coursesApi } from '../api/endpoints';
import { queryKeys } from '../api/queryKeys';

// Static cache config (24 hours)
const STATIC_CACHE = {
  staleTime: 24 * 60 * 60 * 1000,
  gcTime: 7 * 24 * 60 * 60 * 1000,
};

// Dynamic cache config (5 minutes)
const DYNAMIC_CACHE = {
  staleTime: 5 * 60 * 1000,
  gcTime: 30 * 60 * 1000,
};

// ============================================
// COURSE CATEGORIES
// ============================================
export const useCourseCategories = () => {
  return useQuery({
    queryKey: queryKeys.courses.categories,
    queryFn: async () => {
      const response = await coursesApi.getCategories();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// COURSES LIST
// ============================================
export const useCourses = (params = {}) => {
  return useQuery({
    queryKey: queryKeys.courses.list(params),
    queryFn: async () => {
      const response = await coursesApi.getCourses(params);
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// COURSE DETAIL
// ============================================
export const useCourseDetail = (slug) => {
  return useQuery({
    queryKey: queryKeys.courses.detail(slug),
    queryFn: async () => {
      const response = await coursesApi.getCourseDetail(slug);
      return response.data;
    },
    enabled: !!slug,
    ...STATIC_CACHE,
  });
};

// ============================================
// COURSE MODULES
// ============================================
export const useCourseModules = (courseSlug) => {
  return useQuery({
    queryKey: ['courses', 'modules', courseSlug],
    queryFn: async () => {
      const response = await coursesApi.getCourseModules(courseSlug);
      return response.data;
    },
    enabled: !!courseSlug,
    ...STATIC_CACHE,
  });
};

// ============================================
// MY ENROLLMENTS
// ============================================
export const useEnrollments = () => {
  return useQuery({
    queryKey: queryKeys.courses.enrollments,
    queryFn: async () => {
      const response = await coursesApi.getEnrollments();
      return response.data;
    },
    ...DYNAMIC_CACHE,
  });
};

// ============================================
// MY COURSES
// ============================================
export const useMyCourses = () => {
  return useQuery({
    queryKey: queryKeys.courses.myCourses,
    queryFn: async () => {
      const response = await coursesApi.getMyCourses();
      return response.data;
    },
    ...DYNAMIC_CACHE,
  });
};

// ============================================
// COURSE REVIEWS
// ============================================
export const useCourseReviews = (courseSlug) => {
  return useQuery({
    queryKey: ['courses', 'reviews', courseSlug],
    queryFn: async () => {
      const response = await coursesApi.getCourseReviews(courseSlug);
      return response.data;
    },
    enabled: !!courseSlug,
    staleTime: 60 * 60 * 1000, // 1 hour
  });
};

// ============================================
// COURSE STATS
// ============================================
export const useCourseStats = () => {
  return useQuery({
    queryKey: queryKeys.courses.stats,
    queryFn: async () => {
      const response = await coursesApi.getCourseStats();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// ENROLL MUTATION
// ============================================
export const useEnrollMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => coursesApi.enroll(data),
    onSuccess: () => {
      // Invalidate and refetch enrollments
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.enrollments });
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.myCourses });
    },
  });
};

// ============================================
// ADD REVIEW MUTATION
// ============================================
export const useAddReviewMutation = (courseSlug) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data) => coursesApi.addReview(courseSlug, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['courses', 'reviews', courseSlug] });
      queryClient.invalidateQueries({ queryKey: queryKeys.courses.detail(courseSlug) });
    },
  });
};