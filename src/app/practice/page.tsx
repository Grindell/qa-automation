"use client"

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  AlertCircle, 
  Clock, 
  Loader2,
  CheckCircle2,
  FileText,
  MousePointer2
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
  
  // Simulation State
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [serverError, setServerError] = useState('');

  // Traps State
  const [delayedButtonVisible, setDelayedButtonVisible] = useState(false);
  const [showTermsRequested, setShowTermsRequested] = useState(false);
  const [termsVisible, setTermsVisible] = useState(false);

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
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(val);
    
    if (!val) return 'Password is required';
    if (!hasMinLength) return 'Minimum 8 characters required';
    if (!hasUpper) return 'Must contain at least one uppercase letter';
    if (!hasDigit) return 'Must contain at least one digit';
    if (!hasSpecial) return 'Must contain at least one special character';
    return '';
  };

  useEffect(() => {
    if (email) setEmailError(validateEmail(email));
  }, [email]);

  useEffect(() => {
    if (password) setPassError(validatePassword(password));
  }, [password]);

  const isFormValid = email && password && !emailError && !passError;

  // Delayed Button Timer (5 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDelayedButtonVisible(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  // Terms of Service Reveal (2 seconds)
  useEffect(() => {
    if (showTermsRequested) {
      const timer = setTimeout(() => {
        setTermsVisible(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setTermsVisible(false);
    }
  }, [showTermsRequested]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);
    setSuccessMsg('');
    setServerError('');

    // Simulate Network Latency (2 seconds)
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'admin@test.com') {
        setServerError('User already exists');
      } else {
        setSuccessMsg('User registered successfully!');
      }
    }, 2000);
  };

  const triggerConfirm = () => {
    window.confirm('Do you accept the automation challenge?');
  };

  return (
    <div className="p-6 md:p-12 space-y-12 max-w-5xl mx-auto">
      <header className="flex items-center gap-4 border-b border-muted pb-8">
        <div className="p-3 bg-primary/20 rounded-xl text-primary border border-primary/30">
          <ShieldCheck size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">Advanced Test Laboratory</h1>
          <p className="text-muted-foreground text-lg">Complex UI Scenarios for Playwright & Selenium</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Registration Form with Mock Server */}
        <AutomationSection title="Mock Server Registration">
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
                disabled={isLoading}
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
                disabled={isLoading}
              />
              {passError && password && (
                <div className="flex items-center gap-1 text-destructive text-xs mt-1" data-testid="password-error">
                  <AlertCircle size={12} /> {passError}
                </div>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full relative" 
              disabled={!isFormValid || isLoading}
              data-testid="submit-btn"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="animate-spin h-4 w-4" data-testid="loading-spinner" /> Validating...
                </span>
              ) : 'Register'}
            </Button>

            {successMsg && (
              <div 
                className="flex items-center justify-center gap-2 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 animate-in zoom-in-95" 
                data-testid="success-msg"
              >
                <CheckCircle2 size={16} /> {successMsg}
              </div>
            )}

            {serverError && (
              <div 
                className="flex items-center justify-center gap-2 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive animate-in shake-1" 
                data-testid="server-error"
              >
                <AlertCircle size={16} /> {serverError}
              </div>
            )}
          </form>
        </AutomationSection>

        <div className="space-y-8">
          {/* Delayed Elements Trap */}
          <AutomationSection title="Timing & Existence">
            <div className="space-y-6">
              <div className="min-h-[60px] flex items-center justify-center border border-dashed border-muted rounded-lg p-4 bg-muted/5">
                {delayedButtonVisible ? (
                  <Button variant="outline" data-testid="delayed-button" className="animate-in fade-in duration-1000">
                    <Clock className="mr-2 h-4 w-4" /> Click Me After 5s
                  </Button>
                ) : (
                  <span className="text-sm text-muted-foreground italic">
                    Waiting for component mount (5s timer)...
                  </span>
                )}
              </div>

              <div className="space-y-4 pt-4 border-t border-muted/30">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="tos" 
                    checked={showTermsRequested} 
                    onCheckedChange={(val) => setShowTermsRequested(!!val)}
                    data-testid="terms-checkbox"
                  />
                  <Label htmlFor="tos">Terms of Service</Label>
                </div>
                
                {showTermsRequested && !termsVisible && (
                  <div className="text-xs text-accent animate-pulse">
                    Loading legal document...
                  </div>
                )}
                
                {termsVisible && (
                  <div 
                    className="p-4 bg-accent/5 border border-accent/20 rounded-lg space-y-3 animate-in fade-in slide-in-from-top-2 duration-700"
                    data-testid="terms-block"
                  >
                    <div className="flex items-center gap-2 text-accent font-bold text-sm">
                      <FileText size={14} /> Legal Agreement
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      By clicking accept, you agree to allow automated scripts to click this button. 
                      This block appeared after a 2-second simulated delay.
                    </p>
                    <Button size="sm" className="w-full" data-testid="accept-terms-btn">Accept</Button>
                  </div>
                )}
              </div>
            </div>
          </AutomationSection>

          {/* Dialogs & Alerts */}
          <AutomationSection title="Browser Dialogs">
            <div className="space-y-4">
              <p className="text-xs text-muted-foreground">
                Handling standard browser alerts requires specific driver commands.
              </p>
              <Button 
                variant="secondary" 
                className="w-full gap-2" 
                onClick={triggerConfirm}
                data-testid="confirm-trigger"
              >
                <MousePointer2 size={16} /> Trigger window.confirm
              </Button>
            </div>
          </AutomationSection>
        </div>
      </div>
    </div>
  );
}
