// src/lib/api/campaigns.ts
import { apiFetch } from "../api";

export type Campaign = {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  description?: string | null;
  totalLeads?: number;
  successfulLeads?: number;
  responseRate?: number;
  progress?: number;
  createdAt?: string;
  connectionRequests?: number;
  messages?: number;
};

// --- Campaign APIs ---
export async function fetchCampaigns(
  status = 'all',
  sort = 'createdAt.desc'
): Promise<Campaign[]> {
  const data = await apiFetch<{ campaigns: Campaign[] }>(
    `/api/campaigns?status=${encodeURIComponent(status)}&sort=${encodeURIComponent(sort)}`
  );
  return data.campaigns;
}

export async function getCampaignById(id: string): Promise<Campaign> {
  const data = await apiFetch<{ campaign: Campaign }>(
    `/api/campaigns/${encodeURIComponent(id)}`
  );
  return data.campaign;
}

export async function createCampaign(payload: {
  name: string;
  description?: string;
  status?: string;
}): Promise<Campaign> {
  const data = await apiFetch<{ campaign: Campaign }>(`/api/campaigns`, {
    method: 'POST',
    json: payload,
  });
  return data.campaign;
}

export async function updateCampaign(
  id: string,
  payload: Partial<Campaign>
): Promise<Campaign> {
  const data = await apiFetch<{ campaign: Campaign }>(
    `/api/campaigns/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      json: payload,
    }
  );
  return data.campaign;
}

export async function deleteCampaign(id: string): Promise<{ success: boolean }> {
  return apiFetch<{ success: boolean }>(
    `/api/campaigns/${encodeURIComponent(id)}`,
    { method: 'DELETE' }
  );
}
