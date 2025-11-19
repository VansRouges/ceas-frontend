'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { SignupFormData } from '../multi-step-form';

interface BasicInfoStepProps {
  data: SignupFormData;
  onInputChange: (field: string, value: string) => void;
}

export function BasicInfoStep({ data, onInputChange }: BasicInfoStepProps) {
  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold mb-6">Step 1: Basic Information</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            placeholder="Enter your first name"
            value={data.firstName}
            onChange={(e) => onInputChange('firstName', e.target.value)}
            className="bg-slate-50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            placeholder="Enter your last name"
            value={data.lastName}
            onChange={(e) => onInputChange('lastName', e.target.value)}
            className="bg-slate-50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={data.email}
          onChange={(e) => onInputChange('email', e.target.value)}
          className="bg-slate-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phoneNumber">Phone Number *</Label>
        <Input
          id="phoneNumber"
          placeholder="+1234567890"
          value={data.phoneNumber}
          onChange={(e) => onInputChange('phoneNumber', e.target.value)}
          className="bg-slate-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password *</Label>
        <Input
          id="password"
          type="password"
          placeholder="Create a secure password"
          value={data.password}
          onChange={(e) => onInputChange('password', e.target.value)}
          className="bg-slate-50"
        />
        <p className="text-xs text-muted-foreground">
          Password must be at least 6 characters
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password *</Label>
        <Input
          id="confirmPassword"
          type="password"
          placeholder="Re-enter your password"
          value={data.confirmPassword}
          onChange={(e) => onInputChange('confirmPassword', e.target.value)}
          className="bg-slate-50"
        />
      </div>
    </div>
  );
}
