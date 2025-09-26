'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Icon } from "@iconify/react";

interface PhoneVerificationProps {
  onNext: (phoneNumber: string) => void;
}

export default function PhoneVerification({ onNext }: PhoneVerificationProps) {
  const [country, setCountry] = useState('India (+91)');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Function to format phone number with country code
  const formatPhoneNumber = (phone: string): string => {
    if (!phone) return '';
    
    let countryCode = '';
    switch(country) {
      case 'India (+91)':
        countryCode = '+91';
        break;
      case 'United States (+1)':
        countryCode = '+1';
        break;
      case 'United Kingdom (+44)':
        countryCode = '+44';
        break;
      default:
        countryCode = '+91'; // Default to India
    }
    
    // Remove any non-digit characters from the phone number
    const cleanPhone = phone.replace(/\D/g, '');
    
    // Validate minimum length based on country
    let minLength = 10; // Default minimum length
    
    if (country === 'India (+91)') {
      minLength = 10;
    } else if (country === 'United States (+1)') {
      minLength = 10;
    } else if (country === 'United Kingdom (+44)') {
      minLength = 10;
    }
    
    // Check if phone number meets minimum length requirement
    if (cleanPhone.length < minLength) {
      throw new Error(`Phone number must be at least ${minLength} digits for ${country.split(' ')[0]}`);
    }
    
    // Return the formatted phone number with country code (will be stored in the 'number' field)
    return `${countryCode}${cleanPhone}`;
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!phoneNumber.trim()) {
      setError('Please enter a valid phone number');
      return;
    }
    
    setIsLoading(true);
    
    try {
      // Format the phone number with country code
      let formattedPhone;
      try {
        formattedPhone = formatPhoneNumber(phoneNumber);
      } catch (err: any) {
        setError(err.message || 'Invalid phone number format');
        setIsLoading(false);
        return;
      }
      
      // Call our API to send the OTP
      const response = await fetch('/api/otp/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber: formattedPhone }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to send verification code');
      }
      
      // If successful, move to next step with the formatted phone number
      onNext(formattedPhone);
    } catch (err: any) {
      setError(err.message || 'Failed to send verification code. Please try again.');
      setIsLoading(false);
    }
  };
  
  return (
    <div className="bg-white rounded-lg p-6 w-full">
      <Link href="/" className="block mb-8">
        <Icon icon="mdi:arrow-left" className="text-gray-600" width={24} />
      </Link>
      
      <h1 className="text-2xl font-bold text-center mb-8">Welcome to Scoutleadz</h1>
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-md flex items-center">
          <Icon icon="mdi:alert-circle" className="mr-2" width={20} />
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-2">
            Country
          </label>
          <div className="relative">
            <select
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={isLoading}
            >
              <option>India (+91)</option>
              <option>United States (+1)</option>
              <option>United Kingdom (+44)</option>
              {/* Add more countries as needed */}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <Icon icon="mdi:chevron-down" className="text-gray-500" width={20} />
            </div>
          </div>
        </div>
        
        <div className="mb-6">
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Phone number
          </label>
          <input
            type="tel"
            id="phone"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="Enter your phone number"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isLoading}
          />
        </div>
        
        <p className="text-sm text-gray-600 mb-6">
          We'll call or text you to confirm your number.
          <Link href="/privacy-policy" className="text-blue-500 hover:underline ml-1">
            Privacy Policy
          </Link>
        </p>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? 'Sending verification code...' : 'Next'}
        </button>
      </form>
    </div>
  );
}