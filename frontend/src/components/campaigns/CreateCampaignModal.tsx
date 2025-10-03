// src/components/campaigns/CreateCampaignModal.tsx
'use client';

import React, { useState } from 'react';
import { createCampaign } from '@/lib/api/campaigns';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type Props = {
  onCreated?: (newCampaignId?: string) => void;
};

export default function CreateCampaignModal({ onCreated }: Props) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'draft'|'active'|'paused'|'completed'>('draft');
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const c = await createCampaign({ name, description, status });
      setOpen(false);
      setName(''); setDescription('');
      onCreated?.(c?.id);
    } catch (err: any) {
      setError(err?.message || 'Failed to create campaign');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <EnhancedButton variant="gradient" size="sm">New Campaign</EnhancedButton>
      </DialogTrigger>

      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create Campaign</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          <div>
            <label className="block text-sm font-medium text-muted-foreground">Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Campaign name" />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground">Description</label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Short description" />
          </div>

          <div>
            <label className="block text-sm font-medium text-muted-foreground">Status</label>
            <select className="form-input w-full" value={status} onChange={(e) => setStatus(e.target.value as any)}>
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="flex justify-end gap-2">
            <EnhancedButton variant="outline" onClick={() => setOpen(false)}>Cancel</EnhancedButton>
            <EnhancedButton variant="gradient" onClick={handleCreate} disabled={!name || isLoading}>
              {isLoading ? 'Creating...' : 'Create'}
            </EnhancedButton>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
