import { apiFetch } from '@/lib/api';

export type LeadStatus = 'pending' | 'contacted' | 'responded' | 'converted' | 'pending_approval' | 'do_not_contact';

export async function fetchLeads(params: { limit?: number; cursor?: string; q?: string; status?: string } = {}) {
  const q = new URLSearchParams();
  if (params.limit) q.set('limit', String(params.limit));
  if (params.cursor) q.set('cursor', params.cursor);
  if (params.q) q.set('q', params.q);
  if (params.status) q.set('status', params.status);
  const qs = q.toString();
  return apiFetch<{ leads: any[]; nextCursor: string | null }>(`/api/leads${qs ? `?${qs}` : ''}`);
}

export async function updateLead(id: string, payload: any) {
  return apiFetch<{ lead: any }>(`/api/leads/${id}`, { method: 'PATCH', json: payload });
}
