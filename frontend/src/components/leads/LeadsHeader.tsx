import React from 'react';
import { Plus, Search, Filter, Download } from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

export const LeadsHeader = () => {
  const { 
    leads, 
    leadSearchQuery, 
    leadStatusFilter,
    setLeadSearchQuery, 
    setLeadStatusFilter,
    setAddLeadOpen   // ✅ add this
  } = useAppStore();

  const statusCounts = {
    all: leads.length,
    pending: leads.filter(l => l.status === 'pending').length,
    contacted: leads.filter(l => l.status === 'contacted').length,
    responded: leads.filter(l => l.status === 'responded').length,
    converted: leads.filter(l => l.status === 'converted').length,
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Leads Management
          </h1>
          <p className="text-muted-foreground mt-1">
            Track and manage your sales prospects
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <EnhancedButton variant="outline" size="sm">
            <Download className="w-4 h-4" />
            Export
          </EnhancedButton>
          <EnhancedButton
            variant="gradient"
            size="sm"
            onClick={() => setAddLeadOpen(true)}  // ✅ modal will now open
          >
            <Plus className="w-4 h-4" />
            Add Lead
          </EnhancedButton>
        </div>
      </div>

      {/* Status Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-foreground">{statusCounts.all}</div>
          <div className="text-sm text-muted-foreground">Total Leads</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-warning">{statusCounts.pending}</div>
          <div className="text-sm text-muted-foreground">Pending</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-accent">{statusCounts.contacted}</div>
          <div className="text-sm text-muted-foreground">Contacted</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-primary">{statusCounts.responded}</div>
          <div className="text-sm text-muted-foreground">Responded</div>
        </div>
        <div className="card-gradient p-4 rounded-lg border border-card-border">
          <div className="text-2xl font-bold text-success">{statusCounts.converted}</div>
          <div className="text-sm text-muted-foreground">Converted</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search leads..."
              value={leadSearchQuery}
              onChange={(e) => setLeadSearchQuery(e.target.value)}
              className="pl-10 w-full sm:w-64 bg-surface border-border/50 focus:border-primary"
            />
          </div>
          
          <Select value={leadStatusFilter} onValueChange={setLeadStatusFilter}>
            <SelectTrigger className="w-full sm:w-40 bg-surface border-border/50 focus:border-primary">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="responded">Responded</SelectItem>
              <SelectItem value="converted">Converted</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          {leadSearchQuery && (
            <Badge variant="secondary" className="gap-1">
              Search: "{leadSearchQuery}"
              <button 
                onClick={() => setLeadSearchQuery('')}
                className="ml-1 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          )}
          {leadStatusFilter !== 'all' && (
            <Badge variant="secondary" className="gap-1">
              Status: {leadStatusFilter}
              <button 
                onClick={() => setLeadStatusFilter('all')}
                className="ml-1 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
};
