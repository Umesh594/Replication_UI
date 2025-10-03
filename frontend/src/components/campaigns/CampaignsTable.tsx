// src/components/campaigns/CampaignsTable.tsx
'use client';

import React, { useMemo, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { MoreHorizontal, Play, Pause, BarChart3, Edit, Trash2, Users, MessageSquare, Eye } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { fetchCampaigns, deleteCampaign, Campaign } from '@/lib/api/campaigns';
import { useAppStore } from '@/stores/useAppStore';

export const CampaignsTable: React.FC = () => {
  const router = useRouter();
  const { campaignStatusFilter } = useAppStore(); // keep using your store filter
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const rows = await fetchCampaigns(campaignStatusFilter);
      setCampaigns(rows || []);
    } catch (err) {
      console.error('Failed to load campaigns', err);
    } finally {
      setLoading(false);
    }
  }, [campaignStatusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this campaign?')) return;
    try {
      await deleteCampaign(id);
      await load();
    } catch (err) {
      console.error('Delete failed', err);
      alert('Failed to delete campaign');
    }
  };

  const filteredCampaigns = useMemo(() => {
    // API already filters but keep local safety filter
    return campaigns.filter(c => campaignStatusFilter === 'all' || c.status === campaignStatusFilter);
  }, [campaigns, campaignStatusFilter]);

  const getStatusBadge = (status: string) => {
    const colors = {
      draft: 'bg-muted text-muted-foreground',
      active: 'bg-success/10 text-success border-success/20',
      paused: 'bg-warning/10 text-warning border-warning/20',
      completed: 'bg-primary/10 text-primary border-primary/20'
    };

    return <Badge className={colors[status as keyof typeof colors] || colors.draft}>{status.charAt(0).toUpperCase()+status.slice(1)}</Badge>;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (loading) {
    return <div className="p-6">Loading campaigns...</div>;
  }

  if (filteredCampaigns.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
          <BarChart3 className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No campaigns found</h3>
        <p className="text-muted-foreground">{campaignStatusFilter !== 'all' ? 'Try adjusting your filters' : 'Get started by creating your first campaign'}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/30 hover:bg-muted/40">
              <TableHead className="font-semibold">Campaign</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold text-center">Connection Requests</TableHead>
              <TableHead className="font-semibold text-center">Messages</TableHead>
              <TableHead className="font-semibold text-center">Progress</TableHead>
              <TableHead className="font-semibold">Created</TableHead>
              <TableHead className="font-semibold text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCampaigns.map((campaign) => (
              <TableRow key={campaign.id} className="table-hover cursor-pointer border-border/50" onClick={() => router.push(`/campaigns/${campaign.id}`)}>
                <TableCell className="py-4">
                  <div>
                    <div className="font-medium text-foreground">{campaign.name}</div>
                    <div className="text-sm text-muted-foreground truncate max-w-xs">{campaign.description}</div>
                  </div>
                </TableCell>

                <TableCell className="py-4">{getStatusBadge(campaign.status)}</TableCell>

                <TableCell className="py-4">
                  <div className="text-center space-y-2">
                    <div className="font-bold text-2xl text-foreground">{campaign.connectionRequests ?? 0}</div>
                    <div className="flex items-center justify-center gap-1">
                      <Users className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">requests</span>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="py-4">
                  <div className="text-center space-y-2">
                    <div className="font-bold text-2xl text-foreground">{campaign.messages ?? 0}</div>
                    <div className="flex items-center justify-center gap-1">
                      <MessageSquare className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">messages</span>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="py-4">
                  <div className="w-24 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">{campaign.progress ?? 0}%</span>
                    </div>
                    <Progress value={campaign.progress ?? 0} className="h-2" />
                    <div className="text-xs text-muted-foreground text-center">
                      {Math.round(((campaign.progress ?? 0) / 100) * (campaign.totalLeads ?? 0))} / {campaign.totalLeads ?? 0}
                    </div>
                  </div>
                </TableCell>

                <TableCell className="py-4 text-muted-foreground">{formatDate(campaign.createdAt)}</TableCell>

                <TableCell className="py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={(e) => { e.stopPropagation(); router.push(`/campaigns/${campaign.id}`); }}>
                      <Eye className="w-4 h-4" />
                    </Button>

                    {campaign.status === 'active' ? (
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-warning hover:text-warning" onClick={(e) => e.stopPropagation()}>
                        <Pause className="w-4 h-4" />
                      </Button>
                    ) : campaign.status === 'paused' ? (
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-success hover:text-success" onClick={(e) => e.stopPropagation()}>
                        <Play className="w-4 h-4" />
                      </Button>
                    ) : null}

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={(e) => e.stopPropagation()}>
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => router.push(`/campaigns/${campaign.id}`)}>
                          <Eye className="w-4 h-4 mr-2" /> View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); /* TODO: open edit modal */ }}>
                          <Edit className="w-4 h-4 mr-2" /> Edit Campaign
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <BarChart3 className="w-4 h-4 mr-2" /> View Analytics
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); /* TODO: duplicate */ }}>
                          <Play className="w-4 h-4 mr-2" /> Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={(e) => { e.stopPropagation(); handleDelete(campaign.id); }}>
                          <Trash2 className="w-4 h-4 mr-2" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
