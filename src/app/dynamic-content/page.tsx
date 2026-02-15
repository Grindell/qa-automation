"use client"

import React, { useState } from 'react';
import { Zap, Plus, RefreshCcw, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AutomationSection } from '@/components/automation/AutomationSection';

type DynamicItem = {
  id: string;
  label: string;
  createdAt: string;
};

export default function DynamicContentPage() {
  const [items, setItems] = useState<DynamicItem[]>([]);
  const [chaosMode, setChaosMode] = useState(false);

  const addElement = () => {
    const newId = Math.random().toString(36).substring(7);
    const newItem: DynamicItem = {
      id: newId,
      label: `Dynamic Component ${items.length + 1}`,
      createdAt: new Date().toLocaleTimeString(),
    };
    setItems(prev => [...prev, newItem]);
  };

  const removeElement = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const triggerChaos = () => {
    setChaosMode(true);
    // Regenerate all IDs to break brittle locators
    setItems(prev => prev.map(item => ({
      ...item,
      id: Math.random().toString(36).substring(7),
    })));
    setTimeout(() => setChaosMode(false), 1000);
  };

  const clearAll = () => setItems([]);

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-4xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-6">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <Zap size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dynamic Content</h1>
          <p className="text-muted-foreground">Practice resilient locator strategies for ever-changing DOMs</p>
        </div>
      </header>

      <div className="flex flex-wrap gap-4">
        <Button onClick={addElement} className="gap-2" qa="add_element">
          <Plus size={18} /> Add Element
        </Button>
        <Button 
          variant="destructive" 
          onClick={triggerChaos} 
          className="gap-2" 
          qa="chaos_button"
          disabled={items.length === 0 || chaosMode}
        >
          <RefreshCcw className={chaosMode ? "animate-spin" : ""} size={18} /> Chaos Render
        </Button>
        <Button variant="outline" onClick={clearAll} disabled={items.length === 0}>
          Clear All
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <AutomationSection title="Dynamic Element List">
          <div className="space-y-4" qa="dynamic_container">
            {items.map((item) => (
              <div 
                key={item.id}
                id={item.id}
                className="flex items-center justify-between p-4 bg-card border border-border rounded-lg animate-in slide-in-from-left-4 duration-300"
                qa="dynamic_item"
              >
                <div className="space-y-1">
                  <div className="font-bold">{item.label}</div>
                  <div className="flex gap-4 text-xs text-muted-foreground font-mono">
                    <span>DOM ID: {item.id}</span>
                    <span>Created: {item.createdAt}</span>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => removeElement(item.id)}
                  className="text-muted-foreground hover:text-destructive"
                  qa={`delete_dynamic_${item.id}`}
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            ))}

            {items.length === 0 && (
              <div className="text-center py-12 border-2 border-dashed border-muted rounded-xl text-muted-foreground italic">
                Click "Add Element" to begin generating dynamic content targets.
              </div>
            )}
          </div>
        </AutomationSection>

        <AutomationSection title="Locator Tips">
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              Avoid using the generated <code>id</code> attributes for locators here. Instead, use the consistent 
              <code>[qa="dynamic_item"]</code> attribute or text content to find elements.
            </p>
            <p className="p-3 bg-muted/50 rounded-lg border border-muted font-mono text-xs">
              // WRONG: brittle<br />
              await page.locator('#q8z2x1').click();<br /><br />
              // RIGHT: resilient<br />
              await page.locator('[qa="dynamic_item"]').filter(&#123; hasText: 'Dynamic Component 1' &#125;).click();
            </p>
          </div>
        </AutomationSection>
      </div>
    </div>
  );
}
