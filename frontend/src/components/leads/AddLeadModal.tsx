'use client';

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createLead } from "@/lib/api/leads";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { EnhancedButton } from "@/components/ui/enhanced-button";
import { useAppStore } from "@/stores/useAppStore";

export const AddLeadModal = () => {
  const { isAddLeadOpen, setAddLeadOpen, addLead } = useAppStore();
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    campaignId: "",
    phone: "",
    notes: ""
  });

  const mutation = useMutation({
    mutationFn: createLead,
    onSuccess: (newLead) => {
      addLead(newLead);
      queryClient.invalidateQueries({ queryKey: ["leads"] });
      setAddLeadOpen(false);
      setForm({ name: "", email: "", company: "", campaignId: "", phone: "", notes: "" });
    },
    onError: (err: any) => {
      alert(`Error creating lead: ${err.response?.data?.error || err.message}`);
      console.error(err.response?.data || err);
    }
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting lead:", form); // Debug: check payload
    mutation.mutate(form);
  };

  return (
    <Dialog open={isAddLeadOpen} onOpenChange={setAddLeadOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add New Lead</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <Input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <Input name="company" placeholder="Company" value={form.company} onChange={handleChange} required />
          <Input name="campaignId" placeholder="Campaign ID (UUID)" value={form.campaignId} onChange={handleChange} required />
          <Input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
          <Input name="notes" placeholder="Notes" value={form.notes} onChange={handleChange} />
          <EnhancedButton type="submit" variant="gradient" className="w-full">
            {mutation.isPending ? "Saving..." : "Save Lead"}
          </EnhancedButton>
        </form>
      </DialogContent>
    </Dialog>
  );
};
