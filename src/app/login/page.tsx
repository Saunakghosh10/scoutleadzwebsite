'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Icon } from "@iconify/react";
import { loginUser } from '@/auth/client';

// Component for the login form with search params
function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/dashboard';
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Check if user is already logged in
  useEffect(() => {
    // Check if we have a session cookie
    const cookies = document.cookie.split(';');
    const hasSession = cookies.some(c => c.trim().startsWith('user_session='));
    
    // WhatsApp sharing link with pre-formatted message
    const whatsappLink = "https://wa.me/16468468859?text=Hi";
    
    if (hasSession) {
      // Redirect to WhatsApp instead of dashboard
      window.location.href = whatsappLink;
    }
  }, [router, callbackUrl]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      // Call our login API via client auth
      const result = await loginUser(email, password, callbackUrl);
      
      if (result.error) {
        setError(result.error);
        setIsLoading(false);
        return;
      }
      
      // WhatsApp sharing link with pre-formatted message
      const whatsappLink = "https://wa.me/16468468859?text=Hi";
      
      // Successful login - redirect to WhatsApp instead of dashboard/callbackUrl
      window.location.href = whatsappLink;
    } catch (error) {
      setError('An error occurred. Please try again.');
      setIsLoading(false);
    }
  };
  
  return (
    <div className="w-full max-w-md bg-white rounded-lg p-6">
      <Link href="/" className="block mb-8">
        <Icon icon="mdi:arrow-left" className="text-gray-600" width={24} />
      </Link>
      
      <h1 className="text-2xl font-bold text-center mb-8">Welcome back</h1>
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-md flex items-center">
          <Icon icon="mdi:alert-circle" className="mr-2" width={20} />
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isLoading}
          />
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <Link href="/forgot-password" className="text-sm text-blue-500 hover:underline">
              Forgot password?
            </Link>
          </div>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isLoading}
          />
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors mb-4 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? 'Logging in...' : 'Log in'}
        </button>
        
        <div className="mb-4 text-sm text-center text-gray-600">
          <p className="mb-2">Demo Credentials:</p>
          <p>Email: user@example.com</p>
          <p>Password: password</p>
        </div>
        
        <p className="text-center text-gray-600">
          Don't have an account?{" "}
          <Link href="/register" className="text-blue-500 hover:underline">
            Register for free
          </Link>
        </p>
      </form>
    </div>
  );
}

// Loading fallback component
function LoginLoading() {
  return (
    <div className="w-full max-w-md bg-white rounded-lg p-6 flex justify-center">
      <p>Loading...</p>
    </div>
  );
}

// Main login page component with suspense boundary
export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <Suspense fallback={<LoginLoading />}>
        <LoginForm />
      </Suspense>
    </div>
  );
}