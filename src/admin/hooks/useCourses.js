import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { coursesApi } from '../api/endpoints';

const COURSES_KEY = ['admin', 'courses'];
const CAT_KEY = ['admin', 'courses', 'categories'];

export const useCourseCategories = (params) =>
  useQuery({ queryKey: [...CAT_KEY, params], queryFn: () => coursesApi.getCategories(params).then(r => r.data) });

export const useCourses = (params) =>
  useQuery({ queryKey: [...COURSES_KEY, params], queryFn: () => coursesApi.getCourses(params).then(r => r.data) });

export const useCourseStats = () =>
  useQuery({ queryKey: ['admin', 'courses', 'stats'], queryFn: () => coursesApi.getStats().then(r => r.data) });

const invalidate = (qc) => {
  qc.invalidateQueries({ queryKey: COURSES_KEY });
  qc.invalidateQueries({ queryKey: CAT_KEY });
};

export const useCreateCourse = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: coursesApi.createCourse, onSuccess: () => invalidate(qc) });
};
export const useUpdateCourse = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => coursesApi.updateCourse(id, data), onSuccess: () => invalidate(qc) });
};
export const useDeleteCourse = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: coursesApi.deleteCourse, onSuccess: () => invalidate(qc) });
};
export const useCreateCourseCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: coursesApi.createCategory, onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
export const useUpdateCourseCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }) => coursesApi.updateCategory(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
export const useDeleteCourseCategory = () => {
  const qc = useQueryClient();
  return useMutation({ mutationFn: coursesApi.deleteCategory, onSuccess: () => qc.invalidateQueries({ queryKey: CAT_KEY }) });
};
