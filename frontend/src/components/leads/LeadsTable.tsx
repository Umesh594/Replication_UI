'use client';
import React, { useMemo } from 'react';
import { useAppStore } from '@/stores/useAppStore';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Mail, Phone, Building } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ActivityBars } from './ActivityBars';

export const LeadsTable = () => {
  const { 
    leads, 
    leadSearchQuery, 
    leadStatusFilter,
    setSelectedLead,
    setLeadDetailOpen 
  } = useAppStore();

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = leadSearchQuery === '' || 
        lead.name.toLowerCase().includes(leadSearchQuery.toLowerCase()) ||
        lead.email.toLowerCase().includes(leadSearchQuery.toLowerCase()) ||
        lead.company.toLowerCase().includes(leadSearchQuery.toLowerCase()) ||
        lead.campaign.toLowerCase().includes(leadSearchQuery.toLowerCase());
      
      const matchesStatus = leadStatusFilter === 'all' || lead.status === leadStatusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [leads, leadSearchQuery, leadStatusFilter]);

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: 'status-warning',
      contacted: 'status-info', 
      responded: 'status-success',
      converted: 'status-success',
      pending_approval: 'status-warning',
      do_not_contact: 'status-destructive'
    };
    
    const labels = {
      pending_approval: 'Pending Approval',
      do_not_contact: 'Do Not Contact'
    };
    
    return (
      <Badge className={variants[status as keyof typeof variants] || 'status-info'}>
        {labels[status as keyof typeof labels] || status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const handleRowClick = (lead: any) => {
    setSelectedLead(lead);
    setLeadDetailOpen(true);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (filteredLeads.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-muted/50 rounded-full flex items-center justify-center mb-4">
          <Mail className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-2">No leads found</h3>
        <p className="text-muted-foreground">
          {leadSearchQuery || leadStatusFilter !== 'all' 
            ? 'Try adjusting your filters or search query'
            : 'Get started by adding your first lead'
          }
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30 hover:bg-muted/40">
            <TableHead className="font-semibold">Lead</TableHead>
            <TableHead className="font-semibold">Campaign</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold">Last Contact</TableHead>
            <TableHead className="font-semibold text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredLeads.map((lead) => (
            <TableRow 
              key={lead.id} 
              className="table-hover cursor-pointer border-border/50"
              onClick={() => handleRowClick(lead)}
            >
              <TableCell className="py-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-gradient-primary text-white text-sm font-medium">
                      {lead.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-foreground truncate">{lead.name}</div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Mail className="w-3 h-3" />
                      <span className="truncate">{lead.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building className="w-3 h-3" />
                      <span className="truncate">{lead.company}</span>
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                <div className="font-medium text-foreground">{lead.campaign}</div>
              </TableCell>
              <TableCell className="py-4">
                <ActivityBars level={lead.activityLevel} />
              </TableCell>
              <TableCell className="py-4">
                {getStatusBadge(lead.status)}
              </TableCell>
              <TableCell className="py-4 text-muted-foreground">
                {formatDate(lead.lastContact)}
              </TableCell>
              <TableCell className="py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Mail className="w-4 h-4" />
                  </Button>
                  {lead.phone && (
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Phone className="w-4 h-4" />
                    </Button>
                  )}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Edit Lead</DropdownMenuItem>
                      <DropdownMenuItem>Update Status</DropdownMenuItem>
                      <DropdownMenuItem>Add Note</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
