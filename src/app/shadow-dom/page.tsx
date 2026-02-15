"use client"

import React, { useEffect, useRef } from 'react';
import { Layers, AlertCircle, Info } from 'lucide-react';
import { AutomationSection } from '@/components/automation/AutomationSection';

export default function ShadowDomPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && !containerRef.current.shadowRoot) {
      const shadow = containerRef.current.attachShadow({ mode: 'open' });
      
      const style = document.createElement('style');
      style.textContent = `
        .shadow-wrapper {
          padding: 24px;
          background: #2c313c;
          border: 2px dashed #499cfa;
          border-radius: 12px;
          color: white;
          font-family: sans-serif;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .shadow-title {
          font-size: 1.25rem;
          font-weight: bold;
          margin: 0;
        }
        .shadow-btn {
          background: #499cfa;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s;
        }
        .shadow-btn:hover {
          background: #357abd;
        }
        .status {
          font-size: 0.875rem;
          color: #94a3b8;
        }
      `;

      const wrapper = document.createElement('div');
      wrapper.className = 'shadow-wrapper';
      
      const title = document.createElement('h3');
      title.className = 'shadow-title';
      title.textContent = 'Shadow DOM Encapsulated';
      
      const button = document.createElement('button');
      button.className = 'shadow-btn';
      button.textContent = 'Click Shadow Button';
      button.setAttribute('qa', 'shadow_button');
      button.onclick = () => {
        const status = wrapper.querySelector('.status');
        if (status) status.textContent = 'Last Action: Shadow Button Clicked!';
      };

      const status = document.createElement('div');
      status.className = 'status';
      status.textContent = 'Waiting for interaction...';

      wrapper.appendChild(title);
      wrapper.appendChild(button);
      wrapper.appendChild(status);
      
      shadow.appendChild(style);
      shadow.appendChild(wrapper);
    }
  }, []);

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-4xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-6">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <Layers size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Shadow DOM Sandbox</h1>
          <p className="text-muted-foreground">Practice locating encapsulated elements</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AutomationSection title="The Shadow Host">
          <div className="p-4 bg-muted/10 border border-muted rounded-xl space-y-4">
            <div className="flex items-start gap-3 p-3 bg-blue-500/10 text-blue-400 rounded-lg text-sm">
              <Info className="shrink-0 mt-0.5" size={16} />
              <p>
                The elements inside the dashed box below are rendered in an <strong>open shadow root</strong>. 
                Standard CSS selectors and global DOM queries (like <code>document.querySelector</code>) 
                won't find them without piercing the shadow boundary.
              </p>
            </div>
            
            <div ref={containerRef} qa="shadow_host"></div>
          </div>
        </AutomationSection>

        <AutomationSection title="Testing Strategy">
          <div className="space-y-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 text-foreground font-semibold">
              <AlertCircle size={16} className="text-accent" />
              Locator Challenge
            </div>
            <p>
              In Playwright, you can often reach inside automatically, but for Selenium or direct JS access, 
              you must first locate the host element:
            </p>
            <code className="block p-3 bg-muted rounded-lg text-xs font-mono overflow-auto whitespace-pre">
              {`const host = document.querySelector('[qa="shadow_host"]');\nconst btn = host.shadowRoot.querySelector('[qa="shadow_button"]');`}
            </code>
            <p>
              Automated tests should verify the status text change after clicking the button.
            </p>
          </div>
        </AutomationSection>
      </div>
    </div>
  );
}
