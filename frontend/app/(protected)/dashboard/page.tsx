'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useAppStore } from '@/stores/useAppStore';
import { mockLeads, mockCampaigns } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Users, Megaphone, TrendingUp, Target, Mail, Phone, Plus, ArrowRight } from 'lucide-react';
import { LinkedInAccounts } from '@/components/linkedin/LinkedInAccounts';

const DashboardPage = () => {
  const { leads, campaigns, setLeads, setCampaigns } = useAppStore();

  useEffect(() => {
    // Initialize with mock data
    if (leads.length === 0) setLeads(mockLeads);
    if (campaigns.length === 0) setCampaigns(mockCampaigns);
  }, [leads.length, campaigns.length, setLeads, setCampaigns]);

  // Calculate stats
  const stats = {
    totalLeads: leads.length,
    activeLeads: leads.filter(l => ['contacted', 'responded'].includes(l.status)).length,
    convertedLeads: leads.filter(l => l.status === 'converted').length,
    activeCampaigns: campaigns.filter(c => c.status === 'active').length,
    totalCampaigns: campaigns.length,
    avgResponseRate: campaigns.length > 0 
      ? Math.round(campaigns.reduce((sum, c) => sum + c.responseRate, 0) / campaigns.length)
      : 0
  };

  const conversionRate = stats.totalLeads > 0 
    ? Math.round((stats.convertedLeads / stats.totalLeads) * 100) 
    : 0;

  // Recent leads
  const recentLeads = [...leads]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Active campaigns
  const activeCampaigns = campaigns
    .filter(c => c.status === 'active')
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 4);

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: 'bg-warning/10 text-warning border-warning/20',
      contacted: 'bg-accent/10 text-accent border-accent/20',
      responded: 'bg-primary/10 text-primary border-primary/20',
      converted: 'bg-success/10 text-success border-success/20'
    };
    
    return (
      <Badge className={variants[status as keyof typeof variants] || variants.pending}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Welcome back! 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your leads and campaigns today.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Link href="/leads">
            <EnhancedButton variant="outline" size="sm">
              <Users className="w-4 h-4" />
              View Leads
            </EnhancedButton>
          </Link>
          <Link href="/campaigns">
            <EnhancedButton variant="gradient" size="sm">
              <Plus className="w-4 h-4" />
              New Campaign
            </EnhancedButton>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Leads Card */}
        <Card className="card-gradient border-card-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Leads
            </CardTitle>
            <Users className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.totalLeads}</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-success" />
              <p className="text-xs text-success">+{stats.activeLeads} active</p>
            </div>
          </CardContent>
        </Card>

        {/* Conversions Card */}
        <Card className="card-gradient border-card-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Conversions
            </CardTitle>
            <Target className="w-4 h-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.convertedLeads}</div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-muted-foreground">{conversionRate}% rate</span>
            </div>
            <Progress value={conversionRate} className="mt-2 h-2" />
          </CardContent>
        </Card>

        {/* Active Campaigns Card */}
        <Card className="card-gradient border-card-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Campaigns
            </CardTitle>
            <Megaphone className="w-4 h-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.activeCampaigns}</div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-muted-foreground">
                of {stats.totalCampaigns} total
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Avg Response Rate Card */}
        <Card className="card-gradient border-card-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Response Rate
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stats.avgResponseRate}%</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-success" />
              <p className="text-xs text-success">+5.2% this week</p>
            </div>
            <Progress value={stats.avgResponseRate} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>

      {/* LinkedIn Accounts */}
      <LinkedInAccounts />

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <Card className="card-elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Recent Leads</CardTitle>
              <Link href="/leads">
                <EnhancedButton variant="ghost" size="sm">
                  View all
                  <ArrowRight className="w-4 h-4 ml-1" />
                </EnhancedButton>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentLeads.map((lead) => (
              <div key={lead.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-white text-sm font-medium">
                    {lead.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{lead.name}</p>
                    <p className="text-sm text-muted-foreground">{lead.company}</p>
                  </div>
                </div>
                <div className="text-right">
                  {getStatusBadge(lead.status)}
                  <div className="flex items-center gap-1 mt-1">
                    <Mail className="w-3 h-3 text-muted-foreground" />
                    {lead.phone && <Phone className="w-3 h-3 text-muted-foreground" />}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Active Campaigns */}
        <Card className="card-elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">Active Campaigns</CardTitle>
              <Link href="/campaigns">
                <EnhancedButton variant="ghost" size="sm">
                  View all
                  <ArrowRight className="w-4 h-4 ml-1" />
                </EnhancedButton>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeCampaigns.map((campaign) => (
              <div key={campaign.id} className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-foreground">{campaign.name}</h4>
                  <Badge className="bg-success/10 text-success border-success/20">
                    Active
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{campaign.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{campaign.progress}%</span>
                  </div>
                  <Progress value={campaign.progress} className="h-2" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{campaign.totalLeads} leads</span>
                    <span>{campaign.responseRate}% response rate</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
