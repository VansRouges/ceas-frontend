'use client';

import { useState } from 'react';
import { MultiStepForm } from '@/components/signup/multi-step-form';

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <MultiStepForm />
    </div>
  );
}
