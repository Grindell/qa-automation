"use client"

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CustomDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState('Select an option');

  const options = ['Complex Locator 1', 'Complex Locator 2', 'Nested Element A', 'Hidden Div Trigger'];

  return (
    <div className="relative w-full" qa="custom_dropdown_wrapper">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
        qa="custom_dropdown_trigger"
      >
        <span>{selected}</span>
        <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
      </button>

      {isOpen && (
        <div 
          className="absolute z-50 mt-2 w-full rounded-md border bg-popover text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95"
          qa="custom_dropdown_menu"
        >
          {options.map((option, idx) => (
            <div
              key={option}
              onClick={() => {
                setSelected(option);
                setIsOpen(false);
              }}
              className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground"
              qa={`custom_dropdown_option_${idx}`}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}