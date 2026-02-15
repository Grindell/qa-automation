"use client"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MousePointer2, Loader2, Sparkles } from 'lucide-react';
import { AutomationSection } from '@/components/automation/AutomationSection';

const INITIAL_COUNT = 15;
const BATCH_SIZE = 10;

export default function InfiniteScrollPage() {
  const [items, setItems] = useState<number[]>(Array.from({ length: INITIAL_COUNT }, (_, i) => i + 1));
  const [loading, setLoading] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  const loadMore = useCallback(() => {
    if (loading) return;
    setLoading(true);
    
    // Simulate network delay
    setTimeout(() => {
      setItems(prev => {
        const lastItem = prev[prev.length - 1];
        const nextBatch = Array.from({ length: BATCH_SIZE }, (_, i) => lastItem + i + 1);
        return [...prev, ...nextBatch];
      });
      setLoading(false);
    }, 1500);
  }, [loading]);

  const lastItemRef = useCallback((node: HTMLDivElement) => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        loadMore();
      }
    });
    
    if (node) observer.current.observe(node);
  }, [loading, loadMore]);

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-4xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-6">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <MousePointer2 size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Infinite Scroll</h1>
          <p className="text-muted-foreground">Test scrolling actions and lazy loading</p>
        </div>
      </header>

      <AutomationSection title="Lazy Loaded Content">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4" qa="scroll_container">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <div 
                key={item} 
                ref={isLast ? lastItemRef : null}
                className="p-6 bg-card border border-muted rounded-xl flex flex-col items-center justify-center gap-4 transition-all hover:scale-[1.02] hover:shadow-xl group"
                qa="list_item"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Sparkles size={20} />
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg">Element #{item}</div>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest">Automation Target</p>
                </div>
              </div>
            );
          })}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-12 gap-3" qa="loading_indicator">
            <Loader2 className="animate-spin text-primary" size={32} />
            <p className="text-muted-foreground animate-pulse">Fetching more targets...</p>
          </div>
        )}
      </AutomationSection>
    </div>
  );
}
