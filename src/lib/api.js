const API_BASE = import.meta.env.VITE_API_URL ?? '';

export async function api(path, options = {}) {
  const { headers, body, ...rest } = options;

  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    ...rest,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = new Error(data?.error || 'Request failed');
    error.status = response.status;
    error.details = data?.details ?? null;
    throw error;
  }

  return data;
}
