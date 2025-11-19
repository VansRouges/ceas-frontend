# Frontend Architecture & Backend Integration Guide

## Table of Contents
1. [Frontend Architecture with Next.js](#frontend-architecture-with-nextjs)
2. [Backend Integration & API Connectivity](#backend-integration--api-connectivity)
3. [Implementation Examples](#implementation-examples)

---

## 1. Frontend Architecture with Next.js

### 1.1 Why Next.js for This Application?

Next.js is an ideal choice for the Campus Emergency Alert System because:

- **Server-Side Rendering (SSR)**: Faster initial page loads and better SEO
- **App Router**: Modern file-based routing system (introduced in Next.js 13+)
- **API Routes**: Can create API endpoints if needed (though we're using external backend)
- **Built-in Optimization**: Automatic code splitting, image optimization, and performance enhancements
- **TypeScript Support**: First-class TypeScript support for type safety
- **Client & Server Components**: Flexible rendering strategies

### 1.2 Project Structure & Organization

```
app/                          # Next.js App Router (file-based routing)
├── (auth)/                   # Route group (doesn't affect URL)
│   ├── signin/
│   │   └── page.tsx          # /signin route
│   └── signup/
│       └── page.tsx          # /signup route
├── dashboard/
│   └── page.tsx              # /dashboard route (protected)
├── admin/
│   └── dashboard/
│       └── page.tsx          # /admin/dashboard route (admin only)
├── layout.tsx                # Root layout (wraps all pages)
└── globals.css               # Global styles

components/                    # Reusable React components
├── signin/
│   └── login-form.tsx        # Login form component
├── signup/
│   ├── multi-step-form.tsx   # Main signup form
│   └── steps/                # Step components
├── dashboard/
│   ├── user-dashboard.tsx   # User dashboard
│   └── sos-button.tsx        # SOS button component
├── admin/
│   └── admin-dashboard.tsx   # Admin dashboard
└── ui/                       # Shadcn/ui components

lib/                          # Utility functions and helpers
├── api.ts                    # API client functions
├── auth.ts                   # Authentication utilities
└── utils.ts                  # General utilities

hooks/                        # Custom React hooks
├── use-auth.ts               # Authentication hook
└── use-api.ts                # API call hook

context/                      # React Context providers
└── auth-context.tsx          # Auth context for global state
```

### 1.3 Key Frontend Patterns & Practices

#### A. Component Architecture

**1. Page Components (Route Handlers)**
```typescript
// app/dashboard/page.tsx
'use client'; // Client component (needs interactivity)

import { UserDashboard } from '@/components/dashboard/user-dashboard';
import { ProtectedRoute } from '@/components/auth/protected-route';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <UserDashboard />
    </ProtectedRoute>
  );
}
```

**2. Feature Components**
```typescript
// components/dashboard/user-dashboard.tsx
'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { fetchUserActivity } from '@/lib/api';
import { SOSButton } from './sos-button';
import { ReportForm } from './report-form';
import { ActivityFeed } from './activity-feed';

export function UserDashboard() {
  const { user } = useAuth();
  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActivity();
  }, []);

  const loadActivity = async () => {
    try {
      const data = await fetchUserActivity();
      setActivity(data);
    } catch (error) {
      console.error('Failed to load activity:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1>Welcome, {user?.firstName}</h1>
      <SOSButton />
      <ReportForm onSuccess={loadActivity} />
      <ActivityFeed data={activity} loading={loading} />
    </div>
  );
}
```

**3. Reusable UI Components**
```typescript
// components/ui/button.tsx (Shadcn/ui)
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-md font-medium',
          // Variant styles
          variant === 'default' && 'bg-blue-600 text-white hover:bg-blue-700',
          variant === 'destructive' && 'bg-red-600 text-white hover:bg-red-700',
          // Size styles
          size === 'default' && 'h-10 px-4 py-2',
          size === 'sm' && 'h-9 px-3',
          size === 'lg' && 'h-11 px-8',
          className
        )}
        {...props}
      />
    );
  }
);
```

#### B. State Management Strategy

**1. Local State (useState)**
For component-specific state:
```typescript
const [email, setEmail] = useState('');
const [isLoading, setIsLoading] = useState(false);
```

**2. Context API (Global State)**
For authentication and user data:
```typescript
// context/auth-context.tsx
'use client';

import { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Load from localStorage on mount
    const storedToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('authToken', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

**3. Custom Hooks (Reusable Logic)**
```typescript
// hooks/use-api.ts
import { useState, useCallback } from 'react';
import { useAuth } from './use-auth';

export function useApi() {
  const { token } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const request = useCallback(
    async (url: string, options: RequestInit = {}) => {
      setLoading(true);
      setError(null);

      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';
        const response = await fetch(`${baseUrl}${url}`, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
          },
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || 'Request failed');
        }

        return await response.json();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'An error occurred';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  return { request, loading, error };
}
```

#### C. Form Handling with React Hook Form

```typescript
// components/dashboard/report-form.tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useApi } from '@/hooks/use-api';

const reportSchema = z.object({
  crimeType: z.string().min(1, 'Crime type is required'),
  location: z.string().min(1, 'Location is required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  isAnonymous: z.boolean().default(false),
});

type ReportFormData = z.infer<typeof reportSchema>;

export function ReportForm({ onSuccess }: { onSuccess?: () => void }) {
  const { request, loading, error } = useApi();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ReportFormData>({
    resolver: zodResolver(reportSchema),
  });

  const onSubmit = async (data: ReportFormData) => {
    try {
      await request('/api/reports', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      reset();
      onSuccess?.();
    } catch (err) {
      console.error('Failed to submit report:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Form fields */}
      <div>
        <label>Crime Type</label>
        <input {...register('crimeType')} />
        {errors.crimeType && <span>{errors.crimeType.message}</span>}
      </div>
      {/* More fields... */}
      <button type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Report'}
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}
```

#### D. Protected Routes & Route Guards

```typescript
// components/auth/protected-route.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

export function ProtectedRoute({
  children,
  requireAdmin = false,
}: {
  children: React.ReactNode;
  requireAdmin?: boolean;
}) {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/signin');
      return;
    }

    if (requireAdmin && user?.role !== 'admin' && user?.role !== 'super_admin') {
      router.push('/dashboard');
      return;
    }
  }, [isAuthenticated, user, requireAdmin, router]);

  if (!isAuthenticated) {
    return null; // or loading spinner
  }

  if (requireAdmin && user?.role !== 'admin' && user?.role !== 'super_admin') {
    return null; // or unauthorized message
  }

  return <>{children}</>;
}
```

#### E. Real-time Features with Socket.io

```typescript
// hooks/use-socket.ts
import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './use-auth';

export function useSocket() {
  const { token } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!token) return;

    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';
    const newSocket = io(baseUrl, {
      auth: { token },
      transports: ['websocket'],
    });

    newSocket.on('connect', () => {
      setConnected(true);
      console.log('Socket connected');
    });

    newSocket.on('disconnect', () => {
      setConnected(false);
      console.log('Socket disconnected');
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [token]);

  return { socket, connected };
}

// Usage in SOS component
export function SOSButton() {
  const { socket } = useSocket();
  const { request } = useApi();
  const [sending, setSending] = useState(false);

  const handleSOS = async () => {
    setSending(true);
    try {
      // Get user location
      const location = await getCurrentLocation();
      
      // Send SOS to backend
      const response = await request('/api/sos', {
        method: 'POST',
        body: JSON.stringify({ location }),
      });

      // Socket.io will automatically emit 'newSOS' event to admins
      console.log('SOS sent:', response);
    } catch (error) {
      console.error('Failed to send SOS:', error);
    } finally {
      setSending(false);
    }
  };

  return (
    <button
      onClick={handleSOS}
      disabled={sending}
      className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg text-xl"
    >
      {sending ? 'Sending...' : 'SOS'}
    </button>
  );
}
```

---

## 2. Backend Integration & API Connectivity

### 2.1 API Client Architecture

#### Centralized API Client

```typescript
// lib/api.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000';

interface ApiOptions extends RequestInit {
  requireAuth?: boolean;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private getAuthToken(): string | null {
    if (typeof window === 'undef