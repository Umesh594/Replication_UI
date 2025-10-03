export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

type FetchOptions = RequestInit & { json?: any };

export async function apiFetch<T = any>(path: string, options: FetchOptions = {}): Promise<T> {
  const { json, headers, ...rest } = options;
  const res = await fetch(`${API_URL}${path}`,
    {
      ...rest,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...(headers || {})
      },
      body: json !== undefined ? JSON.stringify(json) : options.body,
    }
  );

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : (await res.text() as any);
  if (!res.ok) {
    const msg = (data && (data.error || data.message)) || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data as T;
}
