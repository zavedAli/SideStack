import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from './api.js';

export function buildProjectsQuery(params = {}) {
  const sp = new URLSearchParams();
  if (params.search?.trim()) sp.set('search', params.search.trim());
  if (params.category && params.category !== 'all') sp.set('category', params.category);
  if (params.stage && params.stage !== 'all') sp.set('stage', params.stage);
  if (params.equity && params.equity !== 'all') sp.set('equity', params.equity);
  if (params.status && params.status !== 'open') sp.set('status', params.status);
  if (params.page) sp.set('page', String(params.page));
  if (params.limit) sp.set('limit', String(params.limit));
  const qs = sp.toString();
  return `/api/projects${qs ? `?${qs}` : ''}`;
}

export function useProjects(params = {}) {
  return useQuery({
    queryKey: ['projects', params],
    queryFn: () => api(buildProjectsQuery(params)),
  });
}

export function useProject(id) {
  return useQuery({
    queryKey: ['projects', id],
    queryFn: () => api(`/api/projects/${id}`),
    enabled: Boolean(id),
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) =>
      api('/api/projects', {
        method: 'POST',
        body: payload,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'founder'] });
    },
  });
}

export function useUpdateProject(id) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) =>
      api(`/api/projects/${id}`, {
        method: 'PATCH',
        body: payload,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['projects', id] });
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'founder'] });
    },
  });
}

export function formatEquity(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return String(value);
  return `${parseFloat(num.toFixed(3))}%`;
}
