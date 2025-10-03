'use client'; // Must be client-side for Zustand

import { create } from 'zustand';

// ----------------- Types -----------------
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  campaign: string;
  status:
    | 'pending'
    | 'contacted'
    | 'responded'
    | 'converted'
    | 'pending_approval'
    | 'do_not_contact';
  lastContact: string;
  phone?: string;
  notes?: string;
  createdAt: string;
  avatar?: string;
  
  activityLevel: number; // 1-5 bars
  linkedinProfile?: string;
  additionalInfo?: {
    connectionStatus: string;
    invitationSent: boolean;
    messagesSent: number;
  };
}

export interface Campaign {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'paused' | 'completed';
  totalLeads: number;
  successfulLeads: number;
  responseRate: number;
  progress: number;
  createdAt?: string; 
  description?: string;
  requestsSent: number;
  requestsAccepted: number;
  requestsReplied: number;
  connectionRequests: number;
  messages: number;
}

export interface LinkedInAccount {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status: 'connected' | 'disconnected' | 'pending';
  requests: string;
}

// ----------------- Store State -----------------
interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;

  // UI
  sidebarCollapsed: boolean;
  selectedLead: Lead | null;
  selectedCampaign: Campaign | null;
  isLeadDetailOpen: boolean;
  isAddLeadOpen: boolean;

  // Filters
  leadSearchQuery: string;
  leadStatusFilter: string;
  campaignStatusFilter: string;

  // Data
  leads: Lead[];
  campaigns: Campaign[];
  linkedinAccounts: LinkedInAccount[];

  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (isAuth: boolean) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSelectedLead: (lead: Lead | null) => void;
  setSelectedCampaign: (campaign: Campaign | null) => void;
  setLeadDetailOpen: (open: boolean) => void;
  setAddLeadOpen: (val: boolean) => void;
  setLeadSearchQuery: (query: string) => void;
  setLeadStatusFilter: (status: string) => void;
  setCampaignStatusFilter: (status: string) => void;
  setLeads: (leads: Lead[]) => void;
  setCampaigns: (campaigns: Campaign[]) => void;
  setLinkedInAccounts: (accounts: LinkedInAccount[]) => void;

  addLead: (lead: Lead) => void;
  updateLead: (id: string, updates: Partial<Lead>) => void;
  deleteLead: (id: string) => void;

  addCampaign: (campaign: Campaign) => void;
  updateCampaign: (id: string, updates: Partial<Campaign>) => void;
  deleteCampaign: (id: string) => void;
}

// ----------------- Store -----------------
export const useAppStore = create<AppState>((set) => ({
  // Initial state
  user: null,
  isAuthenticated: false,
  sidebarCollapsed: false,
  selectedLead: null,
  selectedCampaign: null,
  isLeadDetailOpen: false,
    isAddLeadOpen: false, 
  leadSearchQuery: '',
  leadStatusFilter: 'all',
  campaignStatusFilter: 'all',
  leads: [],
  campaigns: [],
  linkedinAccounts: [],

  // Actions
  setUser: (user) => set({ user }),
  setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setSelectedLead: (selectedLead) => set({ selectedLead }),
  setSelectedCampaign: (selectedCampaign) => set({ selectedCampaign }),
  setLeadDetailOpen: (isLeadDetailOpen) => set({ isLeadDetailOpen }),
  setAddLeadOpen: (isAddLeadOpen) => set({ isAddLeadOpen }),
  setLeadSearchQuery: (leadSearchQuery) => set({ leadSearchQuery }),
  setLeadStatusFilter: (leadStatusFilter) => set({ leadStatusFilter }),
  setCampaignStatusFilter: (campaignStatusFilter) =>
    set({ campaignStatusFilter }),
  setLeads: (leads) => set({ leads }),
  setCampaigns: (campaigns) => set({ campaigns }),
  setLinkedInAccounts: (linkedinAccounts) => set({ linkedinAccounts }),

  addLead: (lead) =>
    set((state) => ({ leads: [...state.leads, lead] })),
  updateLead: (id, updates) =>
    set((state) => ({
      leads: state.leads.map((lead) =>
        lead.id === id ? { ...lead, ...updates } : lead
      ),
    })),
  deleteLead: (id) =>
    set((state) => ({
      leads: state.leads.filter((lead) => lead.id !== id),
    })),

  addCampaign: (campaign) =>
    set((state) => ({ campaigns: [...state.campaigns, campaign] })),
  updateCampaign: (id, updates) =>
    set((state) => ({
      campaigns: state.campaigns.map((campaign) =>
        campaign.id === id ? { ...campaign, ...updates } : campaign
      ),
    })),
  deleteCampaign: (id) =>
    set((state) => ({
      campaigns: state.campaigns.filter(
        (campaign) => campaign.id !== id
      ),
    })),
}));
