"use client"; // Client component for hooks and Zustand store

import { useEffect } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { useQuery } from "@tanstack/react-query";
import { fetchLeads } from "@/services/leads";
import { LeadsTable } from "@/components/leads/LeadsTable";
import { LeadsHeader } from "@/components/leads/LeadsHeader";
import { LeadDetailModal } from "@/components/leads/LeadDetailModal";
import { Card } from "@/components/ui/card";
import { AddLeadModal } from "@/components/leads/AddLeadModal";
export default function LeadsPage() {
  const { setLeads } = useAppStore();

  const { data } = useQuery({
    queryKey: ["leads"],
    queryFn: () => fetchLeads({ limit: 50, status: "all" }),
  });

  useEffect(() => {
    if (data?.leads) {
      setLeads(
        data.leads.map((l: any) => ({
          id: l.id,
          name: l.name,
          email: l.email,
          company: l.company,
          campaign: l.campaignName || "",
          status: l.status,
          lastContact: l.lastContact || l.createdAt,
          phone: l.phone || undefined,
          notes: l.notes || "",
          createdAt: l.createdAt,
          avatar: l.avatar || undefined,
          activityLevel: l.activityLevel ?? 1,
          linkedinProfile: l.linkedinProfile || undefined,
          additionalInfo: {
            connectionStatus: l.connectionStatus || "",
            invitationSent: !!l.invitationSent,
            messagesSent: l.messagesSent ?? 0,
          },
        }))
      );
    }
  }, [data, setLeads]);

  return (
    <div className="space-y-6 animate-fade-in">
      <LeadsHeader />

      <Card className="card-elevated">
        <LeadsTable />
      </Card>

      <LeadDetailModal />
      <AddLeadModal /> 
    </div>
  );
}
