"use client";

import React from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppStore } from "@/stores/useAppStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EnhancedButton } from "@/components/ui/enhanced-button";
import {
  ArrowLeft,
  Users,
  MessageSquare,
  Target,
  BarChart3,
  Settings,
  Play,
  Pause,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { MessageSequenceEditor } from "@/components/messaging/MessageSequenceEditor";

const CampaignDetail: React.FC = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { campaigns } = useAppStore();

  const id = params?.id;
  const campaign = campaigns.find((c) => c.id === id);

  if (!campaign) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
            <BarChart3 className="w-8 h-8 text-muted-foreground" />
          </div>
          <div>
            <h2 className="text-lg font-medium text-foreground mb-2">Campaign not found</h2>
            <p className="text-sm text-muted-foreground mb-4">
              The campaign you're looking for doesn't exist.
            </p>
            <EnhancedButton variant="gradient" onClick={() => router.push("/campaigns")}>
              <ArrowLeft className="w-4 h-4" />
              Back to Campaigns
            </EnhancedButton>
          </div>
        </div>
      </div>
    );
  }

  const getStatusBadgeClass = (status: string) => {
    const variants: Record<string, string> = {
      draft: "status-info",
      active: "status-success",
      paused: "status-warning",
      completed: "status-info",
    };
    return variants[status] || variants.draft;
  };

 const formatDate = (dateString?: string) => {
  if (!dateString) return "No date"; // fallback text
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};


  const connectionRequests = (campaign as any).connectionRequests ?? 0;
  const messages = (campaign as any).messages ?? 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/campaigns")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          <div>
            <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {campaign.name}
            </h1>
            <p className="text-muted-foreground">{campaign.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Badge className={getStatusBadgeClass(campaign.status)}>
            {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
          </Badge>

          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4" />
            Settings
          </Button>

          {campaign.status === "active" ? (
            <Button variant="outline" size="sm" className="text-warning hover:text-warning">
              <Pause className="w-4 h-4" />
              Pause
            </Button>
          ) : (
            <EnhancedButton variant="gradient" size="sm">
              <Play className="w-4 h-4" />
              Start Campaign
            </EnhancedButton>
          )}
        </div>
      </div>

      {/* Enhanced Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Connection Requests</p>
                <p className="text-3xl font-bold text-foreground">{connectionRequests}</p>
                <p className="text-xs text-success flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +12% this week
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Messages Sent</p>
                <p className="text-3xl font-bold text-foreground">{messages}</p>
                <p className="text-xs text-muted-foreground mt-1">0 pending</p>
              </div>
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Response Rate</p>
                <p className="text-3xl font-bold text-foreground">{campaign.responseRate}%</p>
                <Progress value={campaign.responseRate} className="mt-2 h-2" />
              </div>
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Progress</p>
                <p className="text-3xl font-bold text-foreground">{campaign.progress}%</p>
                <Progress value={campaign.progress} className="mt-2 h-2" />
              </div>
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            <span className="hidden sm:inline">Overview</span>
          </TabsTrigger>
          <TabsTrigger value="sequence" className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">Sequence</span>
          </TabsTrigger>
          <TabsTrigger value="leads" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Leads</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            <span className="hidden sm:inline">Analytics</span>
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  Performance Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg border border-blue-200/50">
                    <div className="text-2xl font-bold text-blue-600">{campaign.totalLeads}</div>
                    <div className="text-sm text-blue-600/70">Total Leads</div>
                  </div>
                  <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg border border-green-200/50">
                    <div className="text-2xl font-bold text-green-600">{campaign.successfulLeads}</div>
                    <div className="text-sm text-green-600/70">Converted</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Connection Acceptance</span>
                      <span className="font-medium">73%</span>
                    </div>
                    <Progress value={73} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Message Response</span>
                      <span className="font-medium">{campaign.responseRate}%</span>
                    </div>
                    <Progress value={campaign.responseRate} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Campaign Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <div>
                      <p className="font-medium text-sm">Campaign Started</p>
                      <p className="text-xs text-muted-foreground">{formatDate(campaign.createdAt)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <div>
                      <p className="font-medium text-sm">First Connections</p>
                      <p className="text-xs text-muted-foreground">Day 2 - {connectionRequests} requests sent</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full" />
                    <div>
                      <p className="font-medium text-sm">Message Sequence Active</p>
                      <p className="text-xs text-muted-foreground">Day 5 - Automated follow-ups</p>
                    </div>
                  </div>
                  <div className="mt-6 p-3 bg-muted/30 rounded-lg">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Current Progress: </span>
                      <span className="font-medium">{campaign.progress}% Complete</span>
                    </div>
                    <Progress value={campaign.progress} className="mt-2 h-1" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sequence">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-primary" />
                Message Sequence Editor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MessageSequenceEditor campaignId={campaign.id} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leads">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Campaign Leads ({campaign.totalLeads})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Campaign Leads Management</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    View and manage all leads associated with this campaign
                  </p>
                  <EnhancedButton variant="outline">
                    <Users className="w-4 h-4" />
                    View All Leads
                  </EnhancedButton>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Advanced Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
                  <BarChart3 className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Advanced Analytics Dashboard</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Deep insights into campaign performance, conversion funnels, and ROI analysis
                  </p>
                  <EnhancedButton variant="gradient">
                    <TrendingUp className="w-4 h-4" />
                    View Analytics
                  </EnhancedButton>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <Card className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Campaign Settings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mx-auto">
                  <Settings className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">Campaign Configuration</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Manage campaign settings, targeting, and automation rules
                  </p>
                  <EnhancedButton variant="outline">
                    <Settings className="w-4 h-4" />
                    Configure Settings
                  </EnhancedButton>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CampaignDetail;
