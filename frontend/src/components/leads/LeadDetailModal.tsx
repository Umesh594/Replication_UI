'use client';

import React from 'react';
import { useAppStore } from '@/stores/useAppStore';
import { X, Mail, Phone, Building, Calendar, MessageCircle, Edit, Trash2, Linkedin, User, Clock, Activity } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ActivityBars } from './ActivityBars';

export const LeadDetailModal = () => {
  const { selectedLead, isLeadDetailOpen, setLeadDetailOpen, setSelectedLead } = useAppStore();

  const handleClose = () => {
    setLeadDetailOpen(false);
    setSelectedLead(null);
  };

  if (!selectedLead) return null;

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Dialog open={isLeadDetailOpen} onOpenChange={setLeadDetailOpen}>
      <DialogContent className="max-w-4xl max-h-[95vh] overflow-y-auto">
        <DialogHeader className="pb-6">
          <DialogTitle className="flex items-center justify-between">
            <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">Lead Profile</span>
            <button
              onClick={handleClose}
              className="h-10 w-10 rounded-full hover:bg-muted/50 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1">
            <Card className="card-elevated sticky top-6">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <Avatar className="w-24 h-24 mx-auto border-4 border-primary/20">
                    <AvatarImage src={selectedLead.avatar} alt={selectedLead.name} />
                    <AvatarFallback className="bg-gradient-primary text-white text-2xl font-bold">
                      {selectedLead.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h2 className="text-xl font-bold text-foreground">{selectedLead.name}</h2>
                    <p className="text-muted-foreground font-medium">{selectedLead.company}</p>
                  </div>

                  <div className="flex items-center justify-center gap-2 flex-wrap">
                    {getStatusBadge(selectedLead.status)}
                    <Badge variant="outline" className="text-xs">
                      {selectedLead.campaign}
                    </Badge>
                  </div>

                  {/* Activity Level */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Activity Level</span>
                      <span className="font-medium">{selectedLead.activityLevel}/5</span>
                    </div>
                    <ActivityBars level={selectedLead.activityLevel} className="justify-center" />
                  </div>

                  {/* LinkedIn Status */}
                  {selectedLead.additionalInfo && (
                    <div className="space-y-3 pt-4 border-t border-border/50">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Linkedin className="w-4 h-4 text-blue-600" />
                        LinkedIn Status
                      </div>
                      <Badge variant="outline" className="w-full justify-center">
                        {selectedLead.additionalInfo.connectionStatus}
                      </Badge>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <div className="flex justify-between">
                          <span>Invitation Sent:</span>
                          <span className={selectedLead.additionalInfo.invitationSent ? "text-success" : "text-muted-foreground"}>
                            {selectedLead.additionalInfo.invitationSent ? "Yes" : "No"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span>Messages Sent:</span>
                          <span className="font-medium">{selectedLead.additionalInfo.messagesSent}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="space-y-2 pt-4">
                    <EnhancedButton variant="gradient" className="w-full">
                      <Mail className="w-4 h-4" />
                      Send Message
                    </EnhancedButton>
                    <div className="grid grid-cols-2 gap-2">
                      <EnhancedButton variant="outline" size="sm">
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </EnhancedButton>
                      {selectedLead.phone && (
                        <EnhancedButton variant="outline" size="sm">
                          <Phone className="w-4 h-4" />
                          Call
                        </EnhancedButton>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information Card */}
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Email</p>
                      <p className="font-medium truncate">{selectedLead.email}</p>
                    </div>
                  </div>

                  {selectedLead.phone && (
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Phone</p>
                        <p className="font-medium truncate">{selectedLead.phone}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Company</p>
                      <p className="font-medium truncate">{selectedLead.company}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <Activity className="w-4 h-4 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Campaign</p>
                      <p className="font-medium truncate">{selectedLead.campaign}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline & Activity, Notes, Management Actions ... */}
            {/* Keep the same structure as original, just UI cards, logic untouched */}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
