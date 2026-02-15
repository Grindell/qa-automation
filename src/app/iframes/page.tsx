"use client"

import React from 'react';
import { ExternalLink, Info } from 'lucide-react';
import { AutomationSection } from '@/components/automation/AutomationSection';

export default function IFramesPage() {
  return (
    <div className="p-6 md:p-12 space-y-8 max-w-4xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-6">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <ExternalLink size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">iFrame Sandbox</h1>
          <p className="text-muted-foreground">Practice switching contexts and cross-frame interaction</p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-8">
        <AutomationSection title="Embedded Document">
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-3 bg-blue-500/10 text-blue-400 rounded-lg text-sm">
              <Info className="shrink-0 mt-0.5" size={16} />
              <p>
                The form below is inside an <code>&lt;iframe&gt;</code>. In automation scripts, you must switch 
                the driver context to the iframe before you can interact with the elements inside.
              </p>
            </div>
            
            <div className="rounded-xl border border-muted overflow-hidden bg-card h-[300px]">
              <iframe 
                src="/iframes/inner" 
                className="w-full h-full border-none"
                qa="test_iframe"
                title="Automation Sandbox Iframe"
              />
            </div>
          </div>
        </AutomationSection>

        <AutomationSection title="Testing Strategy">
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              To interact with the input field inside the frame:
            </p>
            <code className="block p-3 bg-muted rounded-lg text-xs font-mono overflow-auto whitespace-pre">
              {`// Playwright example\nconst frame = page.frameLocator('[qa="test_iframe"]');\nawait frame.locator('[qa="iframe_input"]').fill('Testing context');\nawait frame.locator('[qa="iframe_button"]').click();`}
            </code>
          </div>
        </AutomationSection>
      </div>
    </div>
  );
}
