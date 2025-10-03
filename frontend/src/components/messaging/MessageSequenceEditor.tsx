'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { EnhancedButton } from '@/components/ui/enhanced-button';
import { Plus, Edit, Trash2, Clock, MessageSquare, Save, X } from 'lucide-react';

interface MessageStep {
  id: string;
  step: number;
  title: string;
  content: string;
  delay: number;
  type: 'connection' | 'message' | 'followup';
}

interface MessageSequenceEditorProps {
  campaignId: string;
  initialSequence?: MessageStep[];
}

export const MessageSequenceEditor = ({ campaignId, initialSequence = [] }: MessageSequenceEditorProps) => {
  const [sequence, setSequence] = useState<MessageStep[]>(initialSequence.length > 0 ? initialSequence : [
    {
      id: '1',
      step: 1,
      title: 'Connection Request',
      content: `Hi {firstName},

I noticed your impressive work at {company} and would love to connect with fellow professionals in our industry.

Best regards,
{senderName}`,
      delay: 0,
      type: 'connection'
    },
    {
      id: '2', 
      step: 2,
      title: 'First Follow-up',
      content: `Hi {firstName},

Thank you for connecting! I hope you're doing well at {company}.

I'd love to learn more about your experience and share some insights about our industry trends.

Best,
{senderName}`,
      delay: 3,
      type: 'message'
    }
  ]);

  const [editingStep, setEditingStep] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<MessageStep | null>(null);

  const handleEdit = (step: MessageStep) => {
    setEditingStep(step.id);
    setEditForm({ ...step });
  };

  const handleSave = () => {
    if (!editForm) return;
    
    setSequence(prev => 
      prev.map(step => step.id === editForm.id ? editForm : step)
    );
    setEditingStep(null);
    setEditForm(null);
  };

  const handleCancel = () => {
    setEditingStep(null);
    setEditForm(null);
  };

  const handleDelete = (stepId: string) => {
    setSequence(prev => prev.filter(step => step.id !== stepId));
  };

  const addNewStep = () => {
    const newStep: MessageStep = {
      id: Date.now().toString(),
      step: sequence.length + 1,
      title: `Step ${sequence.length + 1}`,
      content: '',
      delay: 1,
      type: 'message'
    };
    setSequence(prev => [...prev, newStep]);
    handleEdit(newStep);
  };

  const getStepTypeColor = (type: string) => {
    const colors = {
      connection: 'bg-blue-100 text-blue-700 border-blue-200',
      message: 'bg-green-100 text-green-700 border-green-200',
      followup: 'bg-orange-100 text-orange-700 border-orange-200'
    };
    return colors[type as keyof typeof colors] || colors.message;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Message Sequence</h3>
          <p className="text-sm text-muted-foreground">Configure your automated messaging flow</p>
        </div>
        <EnhancedButton onClick={addNewStep} variant="gradient">
          <Plus className="w-4 h-4" />
          Add Step
        </EnhancedButton>
      </div>

      <div className="space-y-4">
        {sequence.map((step, index) => (
          <Card key={step.id} className="card-elevated">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                    {step.step}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-base">{step.title}</CardTitle>
                      <Badge className={getStepTypeColor(step.type)}>
                        {step.type}
                      </Badge>
                      {step.delay > 0 && (
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          {step.delay} day{step.delay !== 1 ? 's' : ''}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(step)}
                    disabled={editingStep !== null}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(step.id)}
                    className="text-destructive hover:text-destructive"
                    disabled={editingStep !== null}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              {editingStep === step.id && editForm ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Title</label>
                      <Input
                        value={editForm.title}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        placeholder="Step title"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Delay (days)</label>
                      <Input
                        type="number"
                        min="0"
                        value={editForm.delay}
                        onChange={(e) => setEditForm({ ...editForm, delay: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Message Content</label>
                    <Textarea
                      value={editForm.content}
                      onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                      rows={6}
                      placeholder="Enter your message content..."
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      Available variables: {'{firstName}'}, {'{company}'}, {'{senderName}'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <EnhancedButton onClick={handleSave} variant="gradient" size="sm">
                      <Save className="w-4 h-4" />
                      Save Changes
                    </EnhancedButton>
                    <Button onClick={handleCancel} variant="outline" size="sm">
                      <X className="w-4 h-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-3 bg-muted/30 rounded-lg">
                    <pre className="text-sm text-foreground whitespace-pre-wrap font-sans">
                      {step.content || 'No content set'}
                    </pre>
                  </div>
                  
                  {index < sequence.length - 1 && (
                    <div className="flex items-center justify-center py-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <div className="w-8 h-px bg-border"></div>
                        <Clock className="w-3 h-3" />
                        <span>Wait {sequence[index + 1].delay} day{sequence[index + 1].delay !== 1 ? 's' : ''}</span>
                        <div className="w-8 h-px bg-border"></div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {sequence.length === 0 && (
        <Card className="card-elevated">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <MessageSquare className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="font-medium text-foreground mb-2">No message sequence configured</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create your first message step to get started with automated outreach.
            </p>
            <EnhancedButton onClick={addNewStep} variant="gradient">
              <Plus className="w-4 h-4" />
              Create First Step
            </EnhancedButton>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
