import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogApi } from '../api/endpoints';

const LIST_KEY = ['admin', 'blog'];
const CAT_KEY = ['admin', 'blog', 'categories'];

export const useBlogCategories = (params) =>
  useQuery({ queryKey: [...CAT_KEY, params], queryFn: () => blogApi.getCategories(params).then(r => r.data) });

export const useBlogPosts = (params) =>
  useQuery({ queryKey: [...LIST_KEY, params], queryFn: () => blogApi.getPosts(params).then(r => r.data) });

const inv = (qc) => qc.invalidateQueries({ queryKey: LIST_KEY });

export const useCreateBlogPost = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: blogApi.createPost, onSuccess: () => inv(qc) });
};
export const useUpdateBlogPost = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => blogApi.updatePost(id, data), onSuccess: () => inv(qc) });
};
export const useDeleteBlogPost = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: blogApi.deletePost, onSuccess: () => inv(qc) });
};
export const useCreateBlogCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: blogApi.createCategory, onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
export const useUpdateBlogCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => blogApi.updateCategory(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
export const useDeleteBlogCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: blogApi.deleteCategory, onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
