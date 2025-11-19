'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { StepIndicator } from './step-indicator';
import { BasicInfoStep } from './steps/basic-info-step';
import { CampusDetailsStep } from './steps/campus-details-step';
import { EmergencyContactStep } from './steps/emergency-contact-step';

export interface SignupFormData {
  // Step 1: Basic Information
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  password: string;
  confirmPassword: string;

  // Step 2: Campus Details
  faculty: string;
  department: string;
  registrationNumber: string;
  campusLocation: string;

  // Step 3: Emergency Contact
  emergencyContact: {
    fullName: string;
    phoneNumber: string;
    address: string;
  };
}

export function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

  const [formData, setFormData] = useState<SignupFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    confirmPassword: '',
    faculty: '',
    department: '',
    registrationNumber: '',
    campusLocation: '',
    emergencyContact: {
      fullName: '',
      phoneNumber: '',
      address: '',
    },
  });

  const handleInputChange = (field: string, value: string) => {
    if (field.startsWith('emergency.')) {
      const emergencyField = field.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        emergencyContact: {
          ...prev.emergencyContact,
          [emergencyField]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
    setError(null);
  };

  const validateStep = (step: number): boolean => {
    if (step === 1) {
      if (!formData.firstName.trim()) {
        setError('First name is required');
        return false;
      }
      if (!formData.lastName.trim()) {
        setError('Last name is required');
        return false;
      }
      if (!formData.email.trim() || !formData.email.includes('@')) {
        setError('Valid email is required');
        return false;
      }
      if (!formData.phoneNumber.trim()) {
        setError('Phone number is required');
        return false;
      }
      if (!formData.password || formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return false;
      }
      return true;
    }

    if (step === 2) {
      if (!formData.faculty.trim()) {
        setError('Faculty is required');
        return false;
      }
      if (!formData.department.trim()) {
        setError('Department is required');
        return false;
      }
      if (!formData.registrationNumber.trim()) {
        setError('Registration number is required');
        return false;
      }
      if (!formData.campusLocation.trim()) {
        setError('Campus location is required');
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (!formData.emergencyContact.fullName.trim()) {
        setError('Emergency contact name is required');
        return false;
      }
      if (!formData.emergencyContact.phoneNumber.trim()) {
        setError('Emergency contact phone number is required');
        return false;
      }
      if (!formData.emergencyContact.address.trim()) {
        setError('Emergency contact address is required');
        return false;
      }
      return true;
    }

    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        phoneNumber: formData.phoneNumber,
        faculty: formData.faculty,
        department: formData.department,
        registrationNumber: formData.registrationNumber,
        campusLocation: formData.campusLocation,
        emergencyContact: formData.emergencyContact,
      };

      const response = await fetch(`${baseUrl}/api/auth/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('application/json')) {
        setError(`Server error: ${response.status} ${response.statusText}. Please check your backend URL.`);
        setLoading(false);
        return;
      }

      const data = await response.json();

      if (!response.ok || !data.success) {
        // Handle different error response formats
        const errorMessage = data.message || data.error || 'Signup failed. Please try again.';
        setError(errorMessage);
        setLoading(false);
        return;
      }

      setSuccess(true);
      // Store token if needed
      if (data.data?.token) {
        localStorage.setItem('authToken', data.data.token);
        localStorage.setItem('user', JSON.stringify(data.data));
      }
      
      // Redirect based on role after a short delay
      setTimeout(() => {
        const userRole = data.data?.role;
        if (userRole === 'super_admin' || userRole === 'admin') {
          window.location.href = '/admin/dashboard';
        } else {
          window.location.href = '/dashboard';
        }
      }, 2000);
    } catch (err) {
      console.error('[v0] Signup error:', err);
      setError('An error occurred. Please check your backend URL and try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card className="w-full max-w-md">
        <CardContent className="pt-12 text-center">
          <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Success!</h2>
          <p className="text-muted-foreground mb-4">
            Your account has been created. Redirecting to dashboard...
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl shadow-2xl">
      <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
        <CardTitle className="text-2xl">Campus Alert System</CardTitle>
        <CardDescription className="text-blue-100">
          Create your account to get started
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-8">
        <StepIndicator currentStep={currentStep} />

        <div className="mt-8">
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {currentStep === 1 && (
            <BasicInfoStep
              data={formData}
              onInputChange={handleInputChange}
            />
          )}

          {currentStep === 2 && (
            <CampusDetailsStep
              data={formData}
              onInputChange={handleInputChange}
            />
          )}

          {currentStep === 3 && (
            <EmergencyContactStep
              data={formData}
              onInputChange={handleInputChange}
            />
          )}
        </div>

        <div className="flex gap-4 mt-8">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 1 || loading}
            className="flex-1"
          >
            Previous
          </Button>

          {currentStep < 3 ? (
            <Button
              type="button"
              onClick={handleNext}
              disabled={loading}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Next
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Creating Account...' : 'Sign Up'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
