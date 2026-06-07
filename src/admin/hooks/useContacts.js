import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { contactApi } from '../api/endpoints';

const KEYS = {
  all: ['contacts'],
  list: (params) => ['contacts', 'list', params],
  unread: ['contacts', 'unread-count'],
};

export const useContacts = (params = {}) => {
  return useQuery({
    queryKey: KEYS.list(params),
    queryFn: async () => {
      const res = await contactApi.getAll(params);
      return res.data;
    },
    staleTime: 60 * 1000, // 1 minute — messages arrive frequently
  });
};

export const useUnreadCount = () => {
  return useQuery({
    queryKey: KEYS.unread,
    queryFn: async () => {
      const res = await contactApi.getUnreadCount();
      return res.data;
    },
    staleTime: 30 * 1000,
  });
};

export const useMarkRead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => contactApi.markRead(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: KEYS.all });
    },
  });
};

export const useMarkUnread = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => contactApi.markUnread(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: KEYS.all });
    },
  });
};

export const useDeleteContact = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => contactApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: KEYS.all });
    },
  });
};
