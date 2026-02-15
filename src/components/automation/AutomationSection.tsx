import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface AutomationSectionProps {
  title: string;
  children: React.ReactNode;
  qa?: string;
}

export function AutomationSection({ title, children, qa }: AutomationSectionProps) {
  return (
    <Card className="shadow-lg border-muted h-full" qa={qa}>
      <CardHeader className="border-b border-muted/50 mb-4 bg-muted/20">
        <CardTitle className="text-lg font-bold tracking-tight text-primary uppercase">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {children}
      </CardContent>
    </Card>
  );
}