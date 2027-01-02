import { useMutation, useQuery } from '@tanstack/react-query';
import { api } from './api.js';

export function usePayments(enabled = true) {
  return useQuery({
    queryKey: ['payments'],
    queryFn: () => api('/api/payments'),
    enabled,
  });
}

export function useCreateCheckoutSession() {
  return useMutation({
    mutationFn: (projectId) =>
      api('/api/payments/checkout', {
        method: 'POST',
        body: { projectId },
      }),
  });
}
