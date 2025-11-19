'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { SignupFormData } from '../multi-step-form';

interface CampusDetailsStepProps {
  data: SignupFormData;
  onInputChange: (field: string, value: string) => void;
}

export function CampusDetailsStep({
  data,
  onInputChange,
}: CampusDetailsStepProps) {
  return (
    <div className="space-y-5">
      <h3 className="text-lg font-semibold mb-6">Step 2: Campus Details</h3>

      <div className="space-y-2">
        <Label htmlFor="faculty">Faculty *</Label>
        <Input
          id="faculty"
          placeholder="e.g., Engineering, Arts, Sciences"
          value={data.faculty}
          onChange={(e) => onInputChange('faculty', e.target.value)}
          className="bg-slate-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="department">Department *</Label>
        <Input
          id="department"
          placeholder="e.g., Computer Science, Biology"
          value={data.department}
          onChange={(e) => onInputChange('department', e.target.value)}
          className="bg-slate-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="registrationNumber">Registration Number *</Label>
        <Input
          id="registrationNumber"
          placeholder="e.g., REG00123"
          value={data.registrationNumber}
          onChange={(e) => onInputChange('registrationNumber', e.target.value)}
          className="bg-slate-50"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="campusLocation">Location on Campus *</Label>
        <Input
          id="campusLocation"
          placeholder="e.g., Main Campus - Building A"
          value={data.campusLocation}
          onChange={(e) => onInputChange('campusLocation', e.target.value)}
          className="bg-slate-50"
        />
      </div>
    </div>
  );
}
