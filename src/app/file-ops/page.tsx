"use client"

import React, { useState } from 'react';
import { Upload, Download, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AutomationSection } from '@/components/automation/AutomationSection';
import { Progress } from '@/components/ui/progress';

export default function FileOpsPage() {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');
  const [fileName, setFileName] = useState('');
  const [progress, setProgress] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setUploadStatus('uploading');
      setProgress(0);
      
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setUploadStatus('success');
            return 100;
          }
          return prev + 20;
        });
      }, 300);
    }
  };

  const handleDownload = () => {
    const content = "TestBench Automation Report\nGenerated at: " + new Date().toISOString() + "\nStatus: Success";
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'automation-report.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 md:p-12 space-y-8 max-w-4xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-6">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <FileText size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">File Operations</h1>
          <p className="text-muted-foreground">Test upload/download flows and browser file dialogs</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AutomationSection title="Upload Component">
          <div className="space-y-6">
            <div className="space-y-4">
              <Label htmlFor="file_upload">Select File (Image/Text)</Label>
              <Input 
                id="file_upload" 
                type="file" 
                qa="file_upload" 
                onChange={handleFileUpload}
                className="cursor-pointer file:bg-primary file:text-primary-foreground file:border-none file:rounded-md file:px-3 file:mr-4 file:hover:bg-primary/90"
              />
            </div>

            {uploadStatus === 'uploading' && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>Uploading {fileName}...</span>
                  <span>{progress}%</span>
                </div>
                <Progress value={progress} />
              </div>
            )}

            {uploadStatus === 'success' && (
              <div className="flex items-center gap-2 p-3 bg-green-500/10 text-green-400 rounded-lg border border-green-500/20" qa="upload_success">
                <CheckCircle2 size={18} />
                <div className="text-sm">
                  <span className="font-bold">{fileName}</span> uploaded successfully.
                </div>
              </div>
            )}
          </div>
        </AutomationSection>

        <AutomationSection title="Download Component">
          <div className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Clicking the button below generates a dynamic text file in-memory and triggers a browser download.
            </p>
            <Button 
              onClick={handleDownload} 
              className="w-full gap-2" 
              qa="download_report"
            >
              <Download size={18} /> Download Test Report
            </Button>

            <div className="flex items-start gap-3 p-3 bg-amber-500/10 text-amber-500 rounded-lg text-xs">
              <AlertCircle className="shrink-0 mt-0.5" size={14} />
              <p>
                Verification: In your test, you should intercept the download event or check the default download folder 
                for <code>automation-report.txt</code>.
              </p>
            </div>
          </div>
        </AutomationSection>
      </div>
    </div>
  );
}
