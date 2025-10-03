"use client";

import { LinkedInAccounts } from "@/components/linkedin/LinkedInAccounts";

export default function LinkedInAccountsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          LinkedIn Accounts
        </h1>
        <p className="text-muted-foreground mt-1">
          Manage your connected LinkedIn accounts
        </p>
      </div>

      <LinkedInAccounts />
    </div>
  );
}
