import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  teamApi, testimonialsApi, faqsApi, policiesApi,
  galleryApi, aboutApi, homepageApi, partnersApi, achievementsApi,
} from '../api/endpoints';

const makeHooks = (key, api) => {
  const LIST_KEY = ['admin', key];

  const useList = (params) =>
    useQuery({ queryKey: [...LIST_KEY, params], queryFn: () => api.getAll(params).then(r => r.data) });

  const useCreate = () => {
    const qc = useQueryClient();
    return useMutation({ mutationFn: api.create, onSuccess: () => qc.invalidateQueries({ queryKey: LIST_KEY }) });
  };
  const useUpdate = () => {
    const qc = useQueryClient();
    return useMutation({
      mutationFn: ({ id, data }) => api.update(id, data),
      onSuccess: () => qc.invalidateQueries({ queryKey: LIST_KEY }),
    });
  };
  const useDelete = () => {
    const qc = useQueryClient();
    return useMutation({ mutationFn: api.delete, onSuccess: () => qc.invalidateQueries({ queryKey: LIST_KEY }) });
  };

  return { useList, useCreate, useUpdate, useDelete };
};

// Team
const team = makeHooks('team', teamApi);
export const useTeam = team.useList;
export const useCreateTeamMember = team.useCreate;
export const useUpdateTeamMember = team.useUpdate;
export const useDeleteTeamMember = team.useDelete;

// Testimonials
const testimonials = makeHooks('testimonials', testimonialsApi);
export const useTestimonials = testimonials.useList;
export const useCreateTestimonial = testimonials.useCreate;
export const useUpdateTestimonial = testimonials.useUpdate;
export const useDeleteTestimonial = testimonials.useDelete;

// FAQs
const faqs = makeHooks('faqs', faqsApi);
export const useFAQs = faqs.useList;
export const useCreateFAQ = faqs.useCreate;
export const useUpdateFAQ = faqs.useUpdate;
export const useDeleteFAQ = faqs.useDelete;

// Gallery
export const useGalleryCategories = (params) =>
  useQuery({ queryKey: ['admin', 'gallery', 'categories', params], queryFn: () => galleryApi.getCategories(params).then(r => r.data) });
export const useGalleryItems = (params) =>
  useQuery({ queryKey: ['admin', 'gallery', 'items', params], queryFn: () => galleryApi.getItems(params).then(r => r.data) });

const galleryMutation = (fn) => () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: fn, onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'gallery'] }) });
};
export const useCreateGalleryItem = galleryMutation(galleryApi.createItem);
export const useUpdateGalleryItem = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => galleryApi.updateItem(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'gallery'] }) });
};
export const useDeleteGalleryItem = galleryMutation(galleryApi.deleteItem);
export const useCreateGalleryCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: galleryApi.createCategory, onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'gallery', 'categories'] }) });
};

// Policies
export const usePolicyCategories = (params) =>
  useQuery({ queryKey: ['admin', 'policies', 'categories', params], queryFn: () => policiesApi.getCategories(params).then(r => r.data) });
export const usePolicies = (params) =>
  useQuery({ queryKey: ['admin', 'policies', params], queryFn: () => policiesApi.getAll(params).then(r => r.data) });

export const useCreatePolicy = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: policiesApi.create, onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'policies'] }) });
};
export const useUpdatePolicy = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => policiesApi.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'policies'] }) });
};
export const useDeletePolicy = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: policiesApi.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'policies'] }) });
};

// About (singleton)
export const useAbout = () =>
  useQuery({ queryKey: ['admin', 'about'], queryFn: () => aboutApi.get().then(r => r.data) });
export const useUpdateAbout = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: aboutApi.update, onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'about'] }) });
};

// Homepage (singleton)
export const useHomepage = () =>
  useQuery({ queryKey: ['admin', 'homepage'], queryFn: () => homepageApi.get().then(r => r.data) });
export const useUpdateHomepage = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: homepageApi.update, onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'homepage'] }) });
};

// Partners & Achievements
const partners = makeHooks('partners', partnersApi);
export const usePartners = partners.useList;
export const useCreatePartner = partners.useCreate;
export const useUpdatePartner = partners.useUpdate;
export const useDeletePartner = partners.useDelete;

const achievements = makeHooks('achievements', achievementsApi);
export const useAchievements = achievements.useList;
export const useCreateAchievement = achievements.useCreate;
export const useUpdateAchievement = achievements.useUpdate;
export const useDeleteAchievement = achievements.useDelete;
