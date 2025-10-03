"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from "lucide-react";

export default function MessagesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Messages
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage and track message sequences and conversations
        </p>
      </div>

      <Card className="card-elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Conversations
          </CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          Coming soon... This section will display recent conversations and message queue.
        </CardContent>
      </Card>
    </div>
  );
}
