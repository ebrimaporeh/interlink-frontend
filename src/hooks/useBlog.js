import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogApi } from '../api/endpoints';
import { queryKeys } from '../api/queryKeys';

// Semi-static cache (1 hour)
const SEMI_STATIC_CACHE = {
  staleTime: 60 * 60 * 1000, // 1 hour
  gcTime: 24 * 60 * 60 * 1000, // 24 hours
};

// ============================================
// BLOG CATEGORIES
// ============================================
export const useBlogCategories = () => {
  return useQuery({
    queryKey: queryKeys.blog.categories,
    queryFn: async () => {
      const response = await blogApi.getCategories();
      return response.data;
    },
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// BLOG POSTS
// ============================================
export const useBlogPosts = (params = {}) => {
  return useQuery({
    queryKey: queryKeys.blog.list(params),
    queryFn: async () => {
      const response = await blogApi.getPosts(params);
      return response.data;
    },
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// BLOG POST DETAIL
// ============================================
export const useBlogPost = (slug) => {
  return useQuery({
    queryKey: queryKeys.blog.detail(slug),
    queryFn: async () => {
      const response = await blogApi.getPostDetail(slug);
      return response.data;
    },
    enabled: !!slug,
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// RELATED POSTS
// ============================================
export const useRelatedPosts = (slug) => {
  return useQuery({
    queryKey: queryKeys.blog.related(slug),
    queryFn: async () => {
      const response = await blogApi.getRelatedPosts(slug);
      return response.data;
    },
    enabled: !!slug,
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// LIKE POST MUTATION
// ============================================
export const useLikePostMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (slug) => blogApi.likePost(slug),
    onSuccess: (_, slug) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.detail(slug) });
    },
  });
};