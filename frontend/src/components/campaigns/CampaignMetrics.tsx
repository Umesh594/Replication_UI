import { Card, CardContent } from "@/components/ui/card";
import { Users, Mail, MessageCircle, Reply } from "lucide-react";

interface CampaignMetricsProps {
  totalLeads: number;
  requestsSent: number;
  requestsAccepted: number;
  requestsReplied: number;
}

export const CampaignMetrics = ({
  totalLeads,
  requestsSent,
  requestsAccepted,
  requestsReplied,
}: CampaignMetricsProps) => {
  const metrics = [
    {
      title: "Total Leads",
      value: totalLeads,
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Request Sent",
      value: requestsSent,
      icon: Mail,
      color: "text-purple-600",
    },
    {
      title: "Request Accepted",
      value: requestsAccepted,
      icon: MessageCircle,
      color: "text-green-600",
    },
    {
      title: "Request Replied",
      value: requestsReplied,
      icon: Reply,
      color: "text-orange-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {metrics.map((metric) => (
        <Card key={metric.title} className="card-elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">
                  {metric.title}
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {metric.value}
                </p>
              </div>
              <div className={`p-3 rounded-full bg-muted/20 ${metric.color}`}>
                <metric.icon className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
