import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/endpoints';
import { queryKeys } from '../api/queryKeys';

// Auth cache - never stale (user data doesn't change often)
const AUTH_CACHE = {
  staleTime: Infinity, // Never considered stale
  gcTime: 24 * 60 * 60 * 1000, // 24 hours
};

export const useAuth = () => {
  const queryClient = useQueryClient();

  // Get current user
  const { 
    data: user, 
    isLoading, 
    isError,
    refetch: refetchUser 
  } = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: async () => {
      try {
        const response = await authApi.getMe();
        return response.data;
      } catch (error) {
        if (error.response?.status === 401) {
          return null;
        }
        throw error;
      }
    },
    retry: false,
    ...AUTH_CACHE,
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: (data) => authApi.login(data),
    onSuccess: (response) => {
      const { access, refresh, user: userData } = response.data;
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      queryClient.setQueryData(queryKeys.auth.me, userData);
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: (data) => authApi.register(data),
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      queryClient.setQueryData(queryKeys.auth.me, null);
      queryClient.clear(); // Clear all cached queries
    },
  });

  // Update profile mutation
  const updateProfileMutation = useMutation({
    mutationFn: (data) => authApi.updateProfile(data),
    onSuccess: (response) => {
      queryClient.setQueryData(queryKeys.auth.me, response.data);
    },
  });

  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: (data) => authApi.changePassword(data),
  });

  return {
    // State
    user,
    isAuthenticated: !!user,
    isLoading,
    isError,
    
    // Actions
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    updateProfile: updateProfileMutation.mutateAsync,
    changePassword: changePasswordMutation.mutateAsync,
    refetchUser,
    
    // Loading states
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    isUpdatingProfile: updateProfileMutation.isPending,
    isChangingPassword: changePasswordMutation.isPending,
    
    // Errors
    loginError: loginMutation.error,
    registerError: registerMutation.error,
    updateProfileError: updateProfileMutation.error,
  };
};