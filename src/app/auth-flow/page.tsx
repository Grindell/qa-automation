"use client"

import React, { useState } from 'react';
import { UserCheck, Mail, Lock, User, Briefcase, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AutomationSection } from '@/components/automation/AutomationSection';

export default function AuthFlowPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    role: ''
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="p-6 md:p-12 max-w-2xl mx-auto space-y-8">
      <header className="flex items-center gap-4 border-b border-muted pb-6">
        <div className="p-2 bg-primary/20 rounded-lg text-primary">
          <UserCheck size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Registration Wizard</h1>
          <p className="text-muted-foreground">Multi-step form automation testing</p>
        </div>
      </header>

      <div className="flex justify-between mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
              {s}
            </div>
            <div className={`h-1 w-12 md:w-24 rounded ${step > s ? 'bg-primary' : 'bg-muted'} last:hidden`} />
          </div>
        ))}
      </div>

      <AutomationSection title={`Step ${step}: ${step === 1 ? 'Credentials' : step === 2 ? 'Personal Info' : 'Success'}`}>
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reg_email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 text-muted-foreground h-4 w-4" />
                <Input 
                  id="reg_email" 
                  className="pl-10" 
                  placeholder="name@example.com" 
                  qa="reg_email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg_password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 text-muted-foreground h-4 w-4" />
                <Input 
                  id="reg_password" 
                  type="password" 
                  className="pl-10" 
                  placeholder="••••••••" 
                  qa="reg_password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
            </div>
            <Button className="w-full" onClick={nextStep} disabled={!formData.email || !formData.password} qa="next_button">
              Next Step <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 text-muted-foreground h-4 w-4" />
                <Input 
                  id="full_name" 
                  className="pl-10" 
                  placeholder="John Doe" 
                  qa="reg_fullname"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Company Role</Label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-3 text-muted-foreground h-4 w-4" />
                <Input 
                  id="role" 
                  className="pl-10" 
                  placeholder="QA Engineer" 
                  qa="reg_role"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Button variant="outline" className="flex-1" onClick={prevStep} qa="back_button">
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button className="flex-1" onClick={nextStep} disabled={!formData.fullName || !formData.role} qa="complete_button">
                Complete
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-500">
            <div className="flex justify-center">
              <CheckCircle2 size={64} className="text-primary animate-bounce" />
            </div>
            <h2 className="text-2xl font-bold" qa="success_message">Registration Complete!</h2>
            <p className="text-muted-foreground">
              Thank you for registering, {formData.fullName}. Your account for {formData.email} is now active.
            </p>
            <Button variant="secondary" onClick={() => setStep(1)} qa="restart_button">
              Start Over
            </Button>
          </div>
        )}
      </AutomationSection>
    </div>
  );
}
