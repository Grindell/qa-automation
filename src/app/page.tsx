"use client"

import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  User, 
  FileText, 
  MousePointer2, 
  Clock, 
  AlertCircle, 
  Calendar as CalendarIcon, 
  CheckCircle2,
  Box
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { AutomationSection } from '@/components/automation/AutomationSection';
import { CustomDropdown } from '@/components/automation/CustomDropdown';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';

export default function TestBench() {
  const [isCheckClicked, setIsCheckClicked] = useState(false);
  const [asyncState, setAsyncState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [sliderValue, setSliderValue] = useState([50]);

  const handleAsyncAction = () => {
    setAsyncState('loading');
    setTimeout(() => {
      setAsyncState('success');
    }, 3000);
  };

  const triggerAlert = () => {
    window.alert('This is a standard browser alert for automation testing.');
  };

  return (
    <div className="min-h-screen p-6 md:p-12 space-y-12 max-w-7xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-8">
        <div className="p-3 bg-primary rounded-xl text-primary-foreground">
          <Box size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-foreground" qa="app_title">TestBench</h1>
          <p className="text-muted-foreground text-lg">Web Automation Practice Sandbox</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Form Inputs */}
        <AutomationSection title="Form Inputs">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" className="flex items-center gap-2">
                <User size={14} /> Username
              </Label>
              <Input id="username" placeholder="Enter username" qa="login_field" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pass" className="flex items-center gap-2">
                <Lock size={14} /> Password
              </Label>
              <Input id="pass" type="password" placeholder="••••••••" qa="password_field" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio" className="flex items-center gap-2">
                <FileText size={14} /> Brief Bio
              </Label>
              <Textarea id="bio" placeholder="Tell us about your automation goals..." qa="bio_field" className="min-h-[100px]" />
            </div>
          </div>
        </AutomationSection>

        {/* Selection Elements */}
        <AutomationSection title="Selection Elements">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Standard Select</Label>
              <select 
                className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                qa="standard_select"
              >
                <option value="">Choose an option</option>
                <option value="opt1" qa="standard_option_1">Playwright</option>
                <option value="opt2" qa="standard_option_2">Selenium</option>
                <option value="opt3" qa="standard_option_3">Cypress</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Custom Dropdown (Div-based)</Label>
              <CustomDropdown />
            </div>
          </div>
        </AutomationSection>

        {/* Radio & Checkboxes */}
        <AutomationSection title="Radio & Checkboxes">
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Selection Set A</Label>
              <RadioGroup defaultValue="opt1" className="flex flex-col gap-2">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="opt1" id="r1" qa="radio_option_1" />
                  <Label htmlFor="r1">Option Alpha</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="opt2" id="r2" qa="radio_option_2" />
                  <Label htmlFor="r2">Option Beta</Label>
                </div>
              </RadioGroup>
            </div>
            <div className="pt-4 border-t border-muted/30">
              <div className="flex items-center space-x-2">
                <Checkbox id="agree" qa="checkbox_agree" />
                <Label htmlFor="agree">I agree to terms</Label>
              </div>
              <div className="flex items-center space-x-2 mt-3">
                <Checkbox id="marketing" qa="checkbox_marketing" />
                <Label htmlFor="marketing">Send me newsletters</Label>
              </div>
            </div>
          </div>
        </AutomationSection>

        {/* Interactive Actions */}
        <AutomationSection title="Dynamic Interactions">
          <div className="space-y-6">
            <div className="group p-4 bg-muted/20 border border-dashed border-muted rounded-lg text-center cursor-pointer" qa="hover_section">
              <div className="flex flex-col items-center gap-2">
                <MousePointer2 className="text-accent" />
                <span className="font-medium text-sm">Hover Me</span>
                <p className="text-xs text-accent hidden group-hover:block animate-in slide-in-from-top-1" qa="hidden_text">
                  Automation Detected: Action Successful!
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between">
                <Label>Volume Scaler</Label>
                <span className="text-xs font-mono text-accent">{sliderValue}%</span>
              </div>
              <Slider 
                value={sliderValue} 
                onValueChange={setSliderValue} 
                max={100} 
                step={1} 
                qa="volume_slider" 
              />
            </div>

            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <CalendarIcon size={14} /> Preferred Date
              </Label>
              <Input type="date" qa="date_picker" className="dark:[color-scheme:dark]" />
            </div>
          </div>
        </AutomationSection>

        {/* Stateful Buttons */}
        <AutomationSection title="Stateful Buttons">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="enable_btn" 
                  checked={isCheckClicked} 
                  onCheckedChange={(val) => setIsCheckClicked(!!val)} 
                  qa="enable_checkbox" 
                />
                <Label htmlFor="enable_btn" className="text-xs">Click to enable button</Label>
              </div>
              <Button 
                disabled={!isCheckClicked} 
                className="w-full" 
                qa="conditional_button"
              >
                {isCheckClicked ? 'Action Enabled' : 'Disabled'}
              </Button>
            </div>

            <div className="pt-4 border-t border-muted/30">
              <Button 
                onClick={handleAsyncAction}
                variant={asyncState === 'success' ? 'secondary' : 'default'}
                className="w-full relative overflow-hidden"
                disabled={asyncState === 'loading'}
                qa="async_button"
              >
                {asyncState === 'idle' && (
                  <span className="flex items-center gap-2"><Clock size={16} /> Start Async Action</span>
                )}
                {asyncState === 'loading' && (
                  <span className="flex items-center gap-2"><span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span> Waiting 3s...</span>
                )}
                {asyncState === 'success' && (
                  <span className="flex items-center gap-2"><CheckCircle2 size={16} /> Success!</span>
                )}
              </Button>
            </div>
          </div>
        </AutomationSection>

        {/* Modals & Alerts */}
        <AutomationSection title="Modals & Alerts">
          <div className="space-y-4">
            <Button 
              variant="outline" 
              className="w-full flex items-center gap-2" 
              onClick={triggerAlert}
              qa="browser_alert_trigger"
            >
              <AlertCircle size={16} /> Browser Alert
            </Button>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full flex items-center gap-2" qa="modal_trigger">
                  <Box size={16} /> Open Custom Modal
                </Button>
              </DialogTrigger>
              <DialogContent qa="custom_modal">
                <DialogHeader>
                  <DialogTitle>Automation Target Modal</DialogTitle>
                </DialogHeader>
                <div className="py-6 text-muted-foreground">
                  This modal is a complex DOM structure designed for locator strategy testing. 
                  It includes nested overlays and state-managed transitions.
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="secondary" qa="modal_close_button">Dismiss Modal</Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </AutomationSection>
      </div>

      <footer className="pt-12 text-center text-muted-foreground text-sm border-t border-muted">
        <p>&copy; {new Date().getFullYear()} TestBench - QA & SDET Sandbox Environment</p>
      </footer>
    </div>
  );
}