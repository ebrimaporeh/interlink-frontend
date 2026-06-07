import { useMutation } from '@tanstack/react-query';
import { contactApi } from '../api/endpoints';

export const useContactForm = () => {
  return useMutation({
    mutationFn: (data) => contactApi.submitContact(data),
  });
};