import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './api.js';

export function useFounderDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'founder'],
    queryFn: () => api('/api/dashboard/founder'),
  });
}

export function useProfessionalDashboard() {
  return useQuery({
    queryKey: ['dashboard', 'professional'],
    queryFn: () => api('/api/dashboard/professional'),
  });
}

export function useApplyToProject(projectId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (pitch) =>
      api(`/api/projects/${projectId}/apply`, {
        method: 'POST',
        body: { pitch },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'professional'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useUpdateApplicationStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) =>
      api(`/api/applications/${id}`, {
        method: 'PATCH',
        body: { status },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'founder'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) =>
      api(`/api/projects/${id}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'founder'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useUpdateMilestoneStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }) =>
      api(`/api/milestones/${id}`, {
        method: 'PATCH',
        body: { status },
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'founder'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'professional'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useProfessionals(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.skill && params.skill !== 'all') query.set('skill', params.skill);
  if (params.availability && params.availability !== 'all') {
    query.set('availability', params.availability);
  }
  if (params.page) query.set('page', String(params.page));
  if (params.limit) query.set('limit', String(params.limit));

  const qs = query.toString();

  return useQuery({
    queryKey: ['professionals', params],
    queryFn: () => api(`/api/professionals${qs ? `?${qs}` : ''}`),
  });
}

export function useMyProfile() {
  return useQuery({
    queryKey: ['profile', 'me'],
    queryFn: () => api('/api/profiles/me'),
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) =>
      api('/api/profiles/me', {
        method: 'PATCH',
        body: payload,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile', 'me'] });
      queryClient.invalidateQueries({ queryKey: ['professionals'] });
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: (payload) =>
      api('/api/auth/change-password', {
        method: 'POST',
        body: payload,
      }),
  });
}

export function useDeleteAccount() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () =>
      api('/api/auth/me', {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.clear();
    },
  });
}
