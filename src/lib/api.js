const API_BASE = import.meta.env.VITE_API_URL ?? '';

function formatValidationDetails(details) {
  if (!details || typeof details !== 'object') return '';
  const messages = [];
  for (const value of Object.values(details)) {
    if (Array.isArray(value)) {
      for (const msg of value) {
        if (typeof msg === 'string' && msg.trim()) messages.push(msg.trim());
      }
    }
  }
  return messages.join(' • ');
}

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
    const detailMessage = formatValidationDetails(data?.details);
    const baseMessage = data?.error || 'Request failed';
    const message =
      detailMessage && baseMessage.toLowerCase().includes('validation')
        ? detailMessage
        : detailMessage || baseMessage;

    const error = new Error(message);
    error.status = response.status;
    error.details = data?.details ?? null;
    throw error;
  }

  return data;
}
