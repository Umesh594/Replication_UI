"use client"; // Needed for client-side rendering

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Bell, Shield, Palette } from "lucide-react";

export default function SettingsPage() {
  const cards = [
    { title: "Profile Settings", icon: <User className="w-5 h-5" />, desc: "Coming soon... Profile management features will be available in the next update." },
    { title: "Notifications", icon: <Bell className="w-5 h-5" />, desc: "Coming soon... Notification preferences and settings." },
    { title: "Security", icon: <Shield className="w-5 h-5" />, desc: "Coming soon... Security settings and authentication options." },
    { title: "Appearance", icon: <Palette className="w-5 h-5" />, desc: "Coming soon... Theme customization and display preferences." }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          Settings
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {cards.map((card) => (
          <Card key={card.title} className="card-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {card.icon}
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{card.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
