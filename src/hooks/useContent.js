import { useQuery } from '@tanstack/react-query';
import { contentApi, galleryApi } from '../api/endpoints';
import { queryKeys } from '../api/queryKeys';

// Cache configuration
const STATIC_CACHE = {
  staleTime: 24 * 60 * 60 * 1000, // 24 hours
  gcTime: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// ============================================
// ABOUT PAGE
// ============================================
export const useAbout = () => {
  return useQuery({
    queryKey: queryKeys.content.about,
    queryFn: async () => {
      const response = await contentApi.getAbout();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// TEAM MEMBERS
// ============================================
export const useTeam = () => {
  return useQuery({
    queryKey: queryKeys.content.team,
    queryFn: async () => {
      const response = await contentApi.getTeam();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

export const useTeamMember = (id) => {
  return useQuery({
    queryKey: queryKeys.content.teamMember(id),
    queryFn: async () => {
      const response = await contentApi.getTeamMember(id);
      return response.data;
    },
    enabled: !!id,
    ...STATIC_CACHE,
  });
};

// ============================================
// POLICIES
// ============================================
export const usePolicyCategories = () => {
  return useQuery({
    queryKey: queryKeys.content.policyCategories,
    queryFn: async () => {
      const response = await contentApi.getPolicyCategories();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

export const usePolicies = (params) => {
  return useQuery({
    queryKey: queryKeys.content.policies,
    queryFn: async () => {
      const response = await contentApi.getPolicies(params);
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

export const usePolicyDetail = (id) => {
  return useQuery({
    queryKey: queryKeys.content.policyDetail(id),
    queryFn: async () => {
      const response = await contentApi.getPolicyDetail(id);
      return response.data;
    },
    enabled: !!id,
    ...STATIC_CACHE,
  });
};

// ============================================
// TESTIMONIALS
// ============================================
export const useTestimonials = (params) => {
  return useQuery({
    queryKey: queryKeys.content.testimonials,
    queryFn: async () => {
      const response = await contentApi.getTestimonials(params);
      return response.data;
    },
    staleTime: 60 * 60 * 1000, // 1 hour
    gcTime: 24 * 60 * 60 * 1000,
  });
};

// ============================================
// FAQS
// ============================================
export const useFAQs = (params) => {
  return useQuery({
    queryKey: queryKeys.content.faqs,
    queryFn: async () => {
      const response = await contentApi.getFAQs(params);
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// PARTNERS
// ============================================
export const usePartners = () => {
  return useQuery({
    queryKey: queryKeys.content.partners,
    queryFn: async () => {
      const response = await contentApi.getPartners();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// ACHIEVEMENTS
// ============================================
export const useAchievements = () => {
  return useQuery({
    queryKey: queryKeys.content.achievements,
    queryFn: async () => {
      const response = await contentApi.getAchievements();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// HOMEPAGE DATA
// ============================================
export const useHomepage = () => {
  return useQuery({
    queryKey: queryKeys.content.homepage,
    queryFn: async () => {
      const response = await contentApi.getHomepage();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

// ============================================
// GALLERY
// ============================================
export const useGalleryCategories = () => {
  return useQuery({
    queryKey: queryKeys.gallery.categories,
    queryFn: async () => {
      const response = await galleryApi.getCategories();
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

export const useGalleryItems = (params) => {
  return useQuery({
    queryKey: queryKeys.gallery.items(params),
    queryFn: async () => {
      const response = await galleryApi.getGalleryItems(params);
      return response.data;
    },
    ...STATIC_CACHE,
  });
};

export const useGalleryItem = (id) => {
  return useQuery({
    queryKey: queryKeys.gallery.item(id),
    queryFn: async () => {
      const response = await galleryApi.getGalleryItem(id);
      return response.data;
    },
    enabled: !!id,
    ...STATIC_CACHE,
  });
};