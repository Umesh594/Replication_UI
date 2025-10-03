// src/components/campaigns/CampaignsHeader.tsx
'use client';

import React from 'react';
import { Plus, Search, Filter, Download, TrendingUp } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import CreateCampaignModal from './CreateCampaignModal';

type Props = {
  onCampaignCreated?: (id?: string) => void;
  onQueryChange?: (q: string) => void;
  query?: string;
};

const CampaignsHeader: React.FC<Props> = ({ onCampaignCreated, onQueryChange, query }) => {
  const { campaigns, campaignStatusFilter, setCampaignStatusFilter } = useAppStore();

  const statusCounts = {
    all: campaigns.length,
    active: campaigns.filter(c => c.status === 'active').length,
    paused: campaigns.filter(c => c.status === 'paused').length,
    completed: campaigns.filter(c => c.status === 'completed').length,
    draft: campaigns.filter(c => c.status === 'draft').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">Campaigns</h1>
          <p className="text-muted-foreground mt-1">Manage your marketing campaigns and track performance</p>
        </div>

        <div className="flex items-center gap-3">
          <EnhancedButton variant="outline" size="sm">
            <TrendingUp className="w-4 h-4" /> Analytics
          </EnhancedButton>
          <EnhancedButton variant="outline" size="sm">
            <Download className="w-4 h-4" /> Export
          </EnhancedButton>

          {/* CreateCampaignModal triggers creation and calls onCampaignCreated */}
          <CreateCampaignModal onCreated={onCampaignCreated} />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-foreground">{statusCounts.all}</div>
          <div className="text-sm text-muted-foreground">Total Campaigns</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-success">{statusCounts.active}</div>
          <div className="text-sm text-muted-foreground">Active</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-warning">{statusCounts.paused}</div>
          <div className="text-sm text-muted-foreground">Paused</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-primary">{statusCounts.completed}</div>
          <div className="text-sm text-muted-foreground">Completed</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-muted-foreground">{statusCounts.draft}</div>
          <div className="text-sm text-muted-foreground">Draft</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search campaigns..."
              className="pl-10 w-full sm:w-64 bg-surface border-border/50 focus:border-primary"
              value={query || ''}
              onChange={(e) => onQueryChange?.(e.target.value)}
            />
          </div>

          <Select value={campaignStatusFilter} onValueChange={setCampaignStatusFilter}>
            <SelectTrigger className="w-full sm:w-40 bg-surface border-border/50 focus:border-primary">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2">
          {campaignStatusFilter !== 'all' && (
            <Badge variant="secondary" className="gap-1">
              Status: {campaignStatusFilter}
              <button onClick={() => setCampaignStatusFilter('all')} className="ml-1 hover:text-destructive">×</button>
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
};

export { CampaignsHeader };
