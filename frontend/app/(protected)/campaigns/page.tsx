"use client";

import { useEffect } from "react";
import { useAppStore } from "@/stores/useAppStore";
import { useQuery } from "@tanstack/react-query";
import { fetchCampaigns } from "@/lib/api/campaigns";
import { CampaignsHeader } from "@/components/campaigns/CampaignsHeader";
import { CampaignsTable } from "@/components/campaigns/CampaignsTable";
import { CampaignStats } from "@/components/campaigns/CampaignStats";
import { Card } from "@/components/ui/card";

export default function CampaignsPage() {
  const { setCampaigns } = useAppStore();

  const { data } = useQuery({
    queryKey: ["campaigns"],
    queryFn: () => fetchCampaigns("all", "createdAt.desc"),
  });

  useEffect(() => {
    if (data) {
      setCampaigns(
        data.map((c) => ({
          id: c.id,
          name: c.name,
          status: c.status,
          totalLeads: c.totalLeads ?? 0,
          successfulLeads: c.successfulLeads ?? 0,
          responseRate: c.responseRate ?? 0,
          progress: c.progress ?? 0,
         createdAt: c.createdAt ?? "",
          description: c.description ?? "",
          requestsSent: 0,
          requestsAccepted: 0,
          requestsReplied: 0,
          connectionRequests: c.connectionRequests ?? 0,
          messages: c.messages ?? 0,
        }))
      );
    }
  }, [data, setCampaigns]);

  return (
    <div className="space-y-6 animate-fade-in">
      <CampaignsHeader />
      <CampaignStats />
      <Card className="card-elevated">
        <CampaignsTable />
      </Card>
    </div>
  );
}
