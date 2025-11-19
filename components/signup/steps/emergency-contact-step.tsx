'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { SignupFormData } from '../multi-step-form';

interface EmergencyContactStepProps {
  data: SignupFormData;
  onInputChange: (field: string, value: string) => void;
}

export function EmergencyContactStep({
  data,
  onInputChange,
}: EmergencyContactStepProps) {
  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold mb-6">Step 3: Emergency Contact</h3>

      <Alert className="bg-blue-50 border-blue-200">
        <AlertCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-800">
          This information will be used to contact your emergency contact in case of an incident.
        </AlertDescription>
      </Alert>

      <div className="space-y-2">
        <Label htmlFor="emergencyContactName">
          Emergency Contact Full Name *
        </Label>
        <Input
          id="emergencyContactName"
          placeholder="Enter full name"
          value={data.emergencyContact.fullName}
          onChange={(e) => onInputChange('emergency.fullName', e.target.value)}
          className="bg-slate-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="emergencyPhoneNumber">
          Emergency Contact Phone Number *
        </Label>
        <Input
          id="emergencyPhoneNumber"
          placeholder="+1234567890"
          value={data.emergencyContact.phoneNumber}
          onChange={(e) =>
            onInputChange('emergency.phoneNumber', e.target.value)
          }
          className="bg-slate-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="emergencyAddress">
          Emergency Contact Address *
        </Label>
        <Input
          id="emergencyAddress"
          placeholder="Enter address"
          value={data.emergencyContact.address}
          onChange={(e) => onInputChange('emergency.address', e.target.value)}
          className="bg-slate-50"
        />
      </div>
    </div>
  );
}
