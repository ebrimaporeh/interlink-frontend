import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/endpoints';

export const useMe = () =>
  useQuery({
    queryKey: ['admin', 'me'],
    queryFn: async () => {
      const res = await authApi.me();
      return res.data;
    },
    enabled: !!localStorage.getItem('admin_access_token'),
    retry: false,
  });

export const useLogin = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data) => authApi.login(data),
    onSuccess: (res) => {
      localStorage.setItem('admin_access_token', res.data.access);
      localStorage.setItem('admin_refresh_token', res.data.refresh);
      qc.invalidateQueries({ queryKey: ['admin', 'me'] });
    },
  });
};

export const useLogout = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      localStorage.removeItem('admin_access_token');
      localStorage.removeItem('admin_refresh_token');
      qc.clear();
    },
  });
};
