"use client"

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  AlertCircle, 
  Clock, 
  Settings,
  ChevronDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { AutomationSection } from '@/components/automation/AutomationSection';

export default function PracticePage() {
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passError, setPassError] = useState('');
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);

  // Dynamic Elements State
  const [delayedButtonVisible, setDelayedButtonVisible] = useState(false);
  const [showSecretRequested, setShowSecretRequested] = useState(false);
  const [secretContentVisible, setSecretContentVisible] = useState(false);

  // Validation Logic
  const validateEmail = (val: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!val) return 'Email is required';
    if (!regex.test(val)) return 'Invalid email format';
    return '';
  };

  const validatePassword = (val: string) => {
    const hasMinLength = val.length >= 8;
    const hasUpper = /[A-Z]/.test(val);
    const hasDigit = /\d/.test(val);
    
    if (!val) return 'Password is required';
    if (!hasMinLength) return 'Minimum 8 characters required';
    if (!hasUpper) return 'Must contain at least one uppercase letter';
    if (!hasDigit) return 'Must contain at least one digit';
    return '';
  };

  useEffect(() => {
    setEmailError(validateEmail(email));
  }, [email]);

  useEffect(() => {
    setPassError(validatePassword(password));
  }, [password]);

  const isFormValid = email && password && !emailError && !passError;

  // Delayed Element Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedButtonVisible(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  // Async Content Logic
  useEffect(() => {
    if (showSecretRequested) {
      const timer = setTimeout(() => {
        setSecretContentVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setSecretContentVisible(false);
    }
  }, [showSecretRequested]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      setIsSubmitSuccessful(true);
    }
  };

  return (
    <div className="p-6 md:p-12 space-y-12 max-w-5xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-8">
        <div className="p-3 bg-primary/20 rounded-xl text-primary border border-primary/30">
          <ShieldCheck size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">QA Testing Sandbox</h1>
          <p className="text-muted-foreground text-lg">E2E Automation practice for Playwright & Selenium</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Registration Form Challenge */}
        <AutomationSection title="Validated Registration">
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail size={14} /> Email Address
              </Label>
              <Input 
                id="email" 
                placeholder="qa@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                data-testid="email-input"
                className={emailError && email ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {emailError && email && (
                <div className="flex items-center gap-1 text-destructive text-xs mt-1" data-testid="email-error">
                  <AlertCircle size={12} /> {emailError}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="pass" className="flex items-center gap-2">
                <Lock size={14} /> Password
              </Label>
              <Input 
                id="pass" 
                type="password"
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="password-input"
                className={passError && password ? "border-destructive focus-visible:ring-destructive" : ""}
              />
              {passError && password && (
                <div className="flex items-center gap-1 text-destructive text-xs mt-1" data-testid="password-error">
                  <AlertCircle size={12} /> {passError}
                </div>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={!isFormValid}
              data-testid="register-button"
            >
              Create Account
            </Button>

            {isSubmitSuccessful && (
              <div 
                className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-center animate-in zoom-in-95" 
                data-testid="success-message"
              >
                Registration Successful!
              </div>
            )}
          </form>
        </AutomationSection>

        <div className="space-y-8">
          {/* Dynamic Elements Challenge */}
          <AutomationSection title="Dynamic Timing">
            <div className="space-y-6">
              <div className="min-h-[60px] flex items-center justify-center border border-dashed border-muted rounded-lg p-4">
                {delayedButtonVisible ? (
                  <Button variant="outline" data-testid="delayed-action-button" className="animate-in fade-in duration-500">
                    <Clock className="mr-2 h-4 w-4" /> Delayed Action Available
                  </Button>
                ) : (
                  <span className="text-sm text-muted-foreground italic" data-testid="delayed-loader">
                    Waiting for component appearance...
                  </span>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t border-muted/30">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="show-secret" 
                    checked={showSecretRequested} 
                    onCheckedChange={(val) => setShowSecretRequested(!!val)}
                    data-testid="show-secret-checkbox"
                  />
                  <Label htmlFor="show-secret">Reveal Secret Content (2s delay)</Label>
                </div>
                
                {showSecretRequested && !secretContentVisible && (
                  <div className="text-xs text-accent animate-pulse" data-testid="secret-loading">
                    Decrypting files...
                  </div>
                )}
                
                {secretContentVisible && (
                  <div 
                    className="p-4 bg-accent/10 border border-accent/20 rounded-lg text-accent-foreground text-sm animate-in slide-in-from-top-2"
                    data-testid="secret-text"
                  >
                    <strong>TOP SECRET:</strong> The automation locator strategy is "prefer-data-testid".
                  </div>
                )}
              </div>
            </div>
          </AutomationSection>

          {/* Hover Challenge */}
          <AutomationSection title="State & Hover Interaction">
            <div className="relative group" data-testid="hover-menu-container">
              <Button variant="secondary" className="w-full flex justify-between items-center" data-testid="hover-trigger">
                <span>Hover for Admin Actions</span>
                <ChevronDown size={16} />
              </Button>
              
              <div 
                className="absolute z-10 top-full left-0 w-full mt-1 bg-card border border-muted rounded-md shadow-xl hidden group-hover:block animate-in fade-in slide-in-from-top-1"
                data-testid="hover-content"
              >
                <div className="p-1">
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-muted rounded transition-colors" data-testid="hover-item-1">
                    Export Database
                  </button>
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-muted rounded transition-colors text-destructive" data-testid="hover-item-2">
                    Purge System
                  </button>
                </div>
              </div>
            </div>
          </AutomationSection>
        </div>
      </div>
    </div>
  );
}
