"use client";
import { useAppStore } from "@/stores/useAppStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Plus, Linkedin } from "lucide-react";

export const LinkedInAccounts = () => {
  const { linkedinAccounts } = useAppStore();

  return (
    <Card className="card-elevated">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold">
            LinkedIn Accounts
          </CardTitle>
          <Button size="sm" className="bg-gradient-primary hover:bg-gradient-primary/90">
            <Plus className="w-4 h-4 mr-2" />
            Add Account
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Header row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-sm font-medium text-muted-foreground mb-4">
          <div>Account</div>
          <div>Status</div>
          <div>Requests</div>
        </div>

        {/* Accounts list */}
        {linkedinAccounts.map((account) => (
          <div
            key={account.id}
            className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-center py-3 border-b border-border/50 last:border-0"
          >
            {/* Avatar + Info */}
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={account.avatar} alt={account.name} />
                <AvatarFallback className="bg-gradient-primary text-white text-sm">
                  {account.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">
                    {account.name}
                  </span>
                  <Linkedin className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-sm text-muted-foreground">
                  {account.email}
                </div>
              </div>
            </div>

            {/* Status */}
            <div>
              <Badge className="status-success">Connected</Badge>
            </div>

            {/* Requests Progress */}
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span>{account.requests}</span>
                </div>
                <Progress
                  value={
                    (parseInt(account.requests.split("/")[0]) /
                      parseInt(account.requests.split("/")[1])) *
                    100
                  }
                  className="h-2"
                />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
