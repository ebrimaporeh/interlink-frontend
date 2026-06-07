import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { resourcesApi } from '../api/endpoints';
import { queryKeys } from '../api/queryKeys';

function saveAs(data, filename) {
  const url = URL.createObjectURL(new Blob([data]));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Semi-static cache (1 hour)
const SEMI_STATIC_CACHE = {
  staleTime: 60 * 60 * 1000,
  gcTime: 24 * 60 * 60 * 1000,
};

// ============================================
// RESOURCE CATEGORIES
// ============================================
export const useResourceCategories = () => {
  return useQuery({
    queryKey: queryKeys.resources.categories,
    queryFn: async () => {
      const response = await resourcesApi.getCategories();
      return response.data;
    },
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// RESOURCES LIST
// ============================================
export const useResources = (params = {}) => {
  return useQuery({
    queryKey: queryKeys.resources.list(params),
    queryFn: async () => {
      const response = await resourcesApi.getResources(params);
      return response.data;
    },
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// RESOURCE DETAIL
// ============================================
export const useResourceDetail = (slug) => {
  return useQuery({
    queryKey: queryKeys.resources.detail(slug),
    queryFn: async () => {
      const response = await resourcesApi.getResourceDetail(slug);
      return response.data;
    },
    enabled: !!slug,
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// POPULAR TAGS
// ============================================
export const usePopularTags = () => {
  return useQuery({
    queryKey: queryKeys.resources.popularTags,
    queryFn: async () => {
      const response = await resourcesApi.getPopularTags();
      return response.data;
    },
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// RESOURCE STATS
// ============================================
export const useResourceStats = () => {
  return useQuery({
    queryKey: queryKeys.resources.stats,
    queryFn: async () => {
      const response = await resourcesApi.getResourceStats();
      return response.data;
    },
    ...SEMI_STATIC_CACHE,
  });
};

// ============================================
// SEARCH RESOURCES
// ============================================
export const useSearchResources = (query) => {
  return useQuery({
    queryKey: ['resources', 'search', query],
    queryFn: async () => {
      const response = await resourcesApi.searchResources(query);
      return response.data;
    },
    enabled: !!query && query.length > 2,
    staleTime: 5 * 60 * 1000, // 5 minutes for search results
  });
};

// ============================================
// TRENDING RESOURCES
// ============================================
export const useTrendingResources = () => {
  return useQuery({
    queryKey: ['resources', 'trending'],
    queryFn: async () => {
      const response = await resourcesApi.getTrendingResources();
      return response.data;
    },
    staleTime: 30 * 60 * 1000, // 30 minutes
  });
};

// ============================================
// DOWNLOAD RESOURCE MUTATION
// ============================================
export const useDownloadResource = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (slug) => {
      const response = await resourcesApi.downloadResource(slug);
      return response;
    },
    onSuccess: (response, slug) => {
      // Get filename from Content-Disposition header or use slug
      const contentDisposition = response.headers['content-disposition'];
      let filename = `${slug}.pdf`;
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?([^"]+)"?/);
        if (match) filename = match[1];
      }
      
      // Save the file
      saveAs(response.data, filename);
      
      // Invalidate resource detail to update download count
      queryClient.invalidateQueries({ queryKey: queryKeys.resources.detail(slug) });
    },
  });
};

// ============================================
// RATE RESOURCE MUTATION
// ============================================
export const useRateResource = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ slug, data }) => resourcesApi.rateResource(slug, data),
    onSuccess: (_, { slug }) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.resources.detail(slug) });
    },
  });
};

// ============================================
// BOOKMARKS
// ============================================
export const useBookmarks = () => {
  return useQuery({
    queryKey: ['resources', 'bookmarks'],
    queryFn: async () => {
      const response = await resourcesApi.getBookmarks();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useAddBookmarkMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (resourceId) => resourcesApi.addBookmark(resourceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resources', 'bookmarks'] });
    },
  });
};

export const useRemoveBookmarkMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (resourceId) => resourcesApi.removeBookmark(resourceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resources', 'bookmarks'] });
    },
  });
};