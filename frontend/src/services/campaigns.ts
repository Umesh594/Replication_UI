import { apiFetch } from '@/lib/api';

export async function fetchCampaigns(params: { status?: string; sort?: string } = {}) {
  const q = new URLSearchParams();
  if (params.status) q.set('status', params.status);
  if (params.sort) q.set('sort', params.sort);
  const qs = q.toString();
  return apiFetch<{ campaigns: any[] }>(`/api/campaigns${qs ? `?${qs}` : ''}`);
}

export async function fetchCampaignById(id: string) {
  return apiFetch<{ campaign: any }>(`/api/campaigns/${id}`);
}
