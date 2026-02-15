"use client"

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function IFrameInnerContent() {
  const [submitted, setSubmitted] = useState(false);
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="p-8 bg-muted/30 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm space-y-4 bg-card p-6 rounded-lg border border-border shadow-sm">
        <h3 className="font-bold text-center">IFrame Form Content</h3>
        {submitted ? (
          <div className="text-center p-4 bg-primary/10 rounded border border-primary/20 animate-in zoom-in-95" qa="iframe_success">
            <p className="text-primary font-medium">Message Received!</p>
            <p className="text-xs text-muted-foreground mt-1">Value: {value}</p>
            <Button variant="link" size="sm" onClick={() => setSubmitted(false)} className="mt-2">Reset</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="iframe_input">Frame Message</Label>
              <Input 
                id="iframe_input" 
                placeholder="Type here..." 
                qa="iframe_input"
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" qa="iframe_button" disabled={!value}>
              Submit to Parent
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
