"use client"

import React, { useState } from 'react';
import { Grip, Layout } from 'lucide-react';
import { AutomationSection } from '@/components/automation/AutomationSection';
import { cn } from '@/lib/utils';

type Task = { id: string; content: string };

export default function DragDropPage() {
  const [todoTasks, setTodoTasks] = useState<Task[]>([
    { id: '1', content: 'Configure Playwright' },
    { id: '2', content: 'Write locator strategies' },
    { id: '3', content: 'Debug intermittent failures' },
  ]);
  const [doneTasks, setDoneTasks] = useState<Task[]>([]);
  const [draggingTask, setDraggingTask] = useState<Task | null>(null);
  const [dragSource, setDragSource] = useState<'todo' | 'done' | null>(null);

  const onDragStart = (task: Task, source: 'todo' | 'done') => {
    setDraggingTask(task);
    setDragSource(source);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const onDrop = (target: 'todo' | 'done') => {
    if (!draggingTask || dragSource === target) return;

    if (target === 'done') {
      setTodoTasks(prev => prev.filter(t => t.id !== draggingTask.id));
      setDoneTasks(prev => [...prev, draggingTask]);
    } else {
      setDoneTasks(prev => prev.filter(t => t.id !== draggingTask.id));
      setTodoTasks(prev => [...prev, draggingTask]);
    }

    setDraggingTask(null);
    setDragSource(null);
  };

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-5xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-6">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <Layout size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Drag and Drop</h1>
          <p className="text-muted-foreground">Test native mouse interactions and drag-and-drop APIs</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* To Do Column */}
        <div 
          className="space-y-4"
          onDragOver={onDragOver}
          onDrop={() => onDrop('todo')}
          qa="todo_column"
        >
          <div className="flex items-center justify-between px-2">
            <h2 className="font-bold text-primary flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              TO DO
            </h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{todoTasks.length}</span>
          </div>
          
          <div className="min-h-[400px] bg-muted/20 border border-dashed border-muted rounded-xl p-4 space-y-3">
            {todoTasks.map(task => (
              <div
                key={task.id}
                draggable
                onDragStart={() => onDragStart(task, 'todo')}
                className="bg-card border border-border p-4 rounded-lg shadow-sm flex items-center justify-between group cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors"
                qa={`draggable_item_${task.id}`}
              >
                <span className="text-sm font-medium">{task.content}</span>
                <Grip className="text-muted-foreground group-hover:text-primary transition-colors" size={16} />
              </div>
            ))}
            {todoTasks.length === 0 && (
              <div className="h-full flex items-center justify-center text-muted-foreground text-sm italic">
                No tasks pending
              </div>
            )}
          </div>
        </div>

        {/* Done Column */}
        <div 
          className="space-y-4"
          onDragOver={onDragOver}
          onDrop={() => onDrop('done')}
          qa="done_column"
        >
          <div className="flex items-center justify-between px-2">
            <h2 className="font-bold text-green-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              DONE
            </h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{doneTasks.length}</span>
          </div>

          <div className="min-h-[400px] bg-muted/20 border border-dashed border-muted rounded-xl p-4 space-y-3">
            {doneTasks.map(task => (
              <div
                key={task.id}
                draggable
                onDragStart={() => onDragStart(task, 'done')}
                className="bg-card border border-border p-4 rounded-lg shadow-sm flex items-center justify-between group cursor-grab active:cursor-grabbing opacity-80 hover:opacity-100 hover:border-green-400/50 transition-all"
                qa={`draggable_item_${task.id}`}
              >
                <span className="text-sm font-medium line-through decoration-green-400/50">{task.content}</span>
                <Grip className="text-muted-foreground group-hover:text-green-400 transition-colors" size={16} />
              </div>
            ))}
            {doneTasks.length === 0 && (
              <div className="h-full flex items-center justify-center text-muted-foreground text-sm italic">
                Drop finished tasks here
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
