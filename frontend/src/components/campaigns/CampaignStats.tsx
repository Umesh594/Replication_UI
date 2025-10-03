'use client';

import React from 'react';
import { useAppStore } from '@/stores/useAppStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, Users, Target, BarChart3 } from 'lucide-react';

const CampaignStats: React.FC = () => {
  const { campaigns } = useAppStore();

  const stats = {
    totalLeads: campaigns.reduce((sum, c) => sum + c.totalLeads, 0),
    successfulLeads: campaigns.reduce((sum, c) => sum + c.successfulLeads, 0),
    avgResponseRate:
      campaigns.length > 0
        ? Math.round(campaigns.reduce((sum, c) => sum + c.responseRate, 0) / campaigns.length)
        : 0,
    activeCampaigns: campaigns.filter(c => c.status === 'active').length
  };

  const conversionRate =
    stats.totalLeads > 0 ? Math.round((stats.successfulLeads / stats.totalLeads) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Leads */}
      <Card className="card-gradient border-card-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Leads</CardTitle>
          <Users className="w-4 h-4 text-primary" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{stats.totalLeads}</div>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3 text-success" />
            <p className="text-xs text-success">+12.5% from last month</p>
          </div>
        </CardContent>
      </Card>

      {/* Successful Conversions */}
      <Card className="card-gradient border-card-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Conversions</CardTitle>
          <Target className="w-4 h-4 text-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{stats.successfulLeads}</div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs text-muted-foreground">{conversionRate}% conversion rate</span>
          </div>
          <Progress value={conversionRate} className="mt-2 h-2" />
        </CardContent>
      </Card>

      {/* Average Response Rate */}
      <Card className="card-gradient border-card-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Avg Response Rate</CardTitle>
          <BarChart3 className="w-4 h-4 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{stats.avgResponseRate}%</div>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className="w-3 h-3 text-success" />
            <p className="text-xs text-success">+5.2% from last week</p>
          </div>
          <Progress value={stats.avgResponseRate} className="mt-2 h-2" />
        </CardContent>
      </Card>

      {/* Active Campaigns */}
      <Card className="card-gradient border-card-border">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Active Campaigns</CardTitle>
          <TrendingUp className="w-4 h-4 text-warning" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{stats.activeCampaigns}</div>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs text-muted-foreground">
              {campaigns.length - stats.activeCampaigns} inactive
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export { CampaignStats };
