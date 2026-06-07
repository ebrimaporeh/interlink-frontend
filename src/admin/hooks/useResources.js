import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { resourcesApi } from '../api/endpoints';

const LIST_KEY = ['admin', 'resources'];
const CAT_KEY = ['admin', 'resources', 'categories'];

export const useResourceCategories = (params) =>
  useQuery({ queryKey: [...CAT_KEY, params], queryFn: () => resourcesApi.getCategories(params).then(r => r.data) });

export const useResources = (params) =>
  useQuery({ queryKey: [...LIST_KEY, params], queryFn: () => resourcesApi.getAll(params).then(r => r.data) });

export const useResourceStats = () =>
  useQuery({ queryKey: ['admin', 'resources', 'stats'], queryFn: () => resourcesApi.getStats().then(r => r.data) });

const inv = (qc) => qc.invalidateQueries({ queryKey: LIST_KEY });

export const useCreateResource = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: resourcesApi.create, onSuccess: () => inv(qc) });
};
export const useUpdateResource = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => resourcesApi.update(id, data), onSuccess: () => inv(qc) });
};
export const useDeleteResource = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: resourcesApi.delete, onSuccess: () => inv(qc) });
};
export const useCreateResourceCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: resourcesApi.createCategory, onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
export const useUpdateResourceCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => resourcesApi.updateCategory(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
export const useDeleteResourceCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: resourcesApi.deleteCategory, onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
