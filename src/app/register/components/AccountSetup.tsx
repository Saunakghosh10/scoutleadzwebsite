'use client';

import React, { useState, useRef, FormEvent } from 'react';
import { Icon } from "@iconify/react";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { loginUser, registerUser } from '@/auth/client';

interface AccountSetupProps {
  onComplete?: (name: string) => void;
  handleUserName?: (name: string) => void;
  nextStep?: () => void;
  companyDetails?: {
    company_name: string;
    website: string;
    offerings: string;
    industry: string;
  } | null;
  requirementDetails?: {
    requirement_description: string;
    budget: string;
  } | null;
  phoneNumber?: string;
}

export default function AccountSetup({ 
  onComplete, 
  handleUserName, 
  nextStep,
  companyDetails,
  requirementDetails,
  phoneNumber
}: AccountSetupProps) {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [companyName, setCompanyName] = useState(companyDetails?.company_name || '');
  const [website, setWebsite] = useState(companyDetails?.website || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [urlError, setUrlError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  
  const validateUrl = (url: string): boolean => {
    if (!url) return true; // Optional field
    setUrlError(''); // Clear any previous errors
    return true;
  };
  
  const validateWebsite = (url: string): boolean => {
    if (!url) return true; // Optional field
    return true;
  };
  
  const validateEmail = (email: string): boolean => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
  
  const handleLinkedinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLinkedinUrl(value);
    if (urlError) validateUrl(value);
  };
  
  const handleWebsiteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setWebsite(value);
  };
  
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validate required fields
    if (!firstName.trim() || !lastName.trim()) {
      setError('First name and last name are required');
      return;
    }
    
    if (!email.trim() || !validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }
    
    if (linkedinUrl && !validateUrl(linkedinUrl)) {
      return;
    }
    
    if (website && !validateWebsite(website)) {
      setError('Please enter a valid website URL');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const fullName = `${firstName} ${lastName}`;
      
      // Format URLs properly with https:// if not already present
      let formattedLinkedinUrl = linkedinUrl;
      if (linkedinUrl && !/^https?:\/\//i.test(linkedinUrl)) {
        formattedLinkedinUrl = 'https://' + linkedinUrl;
      }

      let formattedWebsite = companyDetails?.website || website;
      if (formattedWebsite && !/^https?:\/\//i.test(formattedWebsite)) {
        formattedWebsite = 'https://' + formattedWebsite;
      }
      
      // Create registration data object with all fields
      const registrationData = {
        name: fullName,
        email: email.trim(),
        phoneNumber: phoneNumber,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        flow_type: 'vendor' as const,
        linkedin: formattedLinkedinUrl || undefined,
        // Use companyDetails from props if available
        company_name: companyDetails?.company_name || companyName.trim() || undefined,
        website: formattedWebsite || undefined,
        offerings: companyDetails?.offerings || undefined,
        industry: companyDetails?.industry || undefined,
        // Use requirementDetails from props if available
        requirement_description: requirementDetails?.requirement_description || undefined,
        budget: requirementDetails?.budget || undefined
      };
      
      // Call the registration function with standardized data
      const registerResult = await registerUser(registrationData);

      if (registerResult.error) {
        setError(registerResult.error);
        setIsLoading(false);
        return;
      }

      // Only use onComplete callback, no redirection
      if (onComplete) {
        console.log("Completing with name:", firstName);
        onComplete(firstName);
      } else if (handleUserName && nextStep) {
        handleUserName(firstName);
        nextStep();
      }
      
      setIsLoading(false);
      
    } catch (error) {
      console.error('Registration error:', error);
      setError('An error occurred during registration. Please try again.');
      setIsLoading(false);
    }
  };
  
  return (
    <div className="bg-white rounded-lg p-6 w-full">
      <div className="flex justify-center mb-6">
        <Image 
          src="/assets/scoutleadzcta.png" 
          alt="Scoutleadz" 
          width={48} 
          height={48}
          className="object-contain"
        />
      </div>
      
      <h1 className="text-2xl font-bold text-center mb-6">Register Profile</h1>
      
      {/* Progress bar */}
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-2">Add Personal details</p>
        <div className="w-full bg-gray-100 h-2 rounded-full">
          <div className="bg-blue-500 h-2 rounded-full w-5/6"></div>
        </div>
      </div>
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-md flex items-center">
          <Icon icon="mdi:alert-circle" className="mr-2" width={20} />
          {error}
        </div>
      )}
      
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        {/* Name fields - side by side on larger screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* First Name */}
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
              First Name*
            </label>
            <input
              id="firstName"
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              disabled={isLoading}
            />
          </div>
          
          {/* Last Name */}
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
              Last Name*
            </label>
            <input
              id="lastName"
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              disabled={isLoading}
            />
          </div>
        </div>
        
        {/* Work Email */}
        <div className="mb-6">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Work Email*
          </label>
          <input
            id="email"
            type="email"
            placeholder="Work Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isLoading}
          />
        </div>

        {/* Company Name */}
        <div className="mb-6">
          <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            placeholder="Company Name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
        </div>

        {/* Website */}
        <div className="mb-6">
          <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
            Company Website
          </label>
          <input
            id="website"
            type="url"
            placeholder="https://example.com"
            value={website}
            onChange={handleWebsiteChange}
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
        </div>
        
        {/* LinkedIn URL */}
        <div className="mb-8">
          <label htmlFor="linkedinUrl" className="block text-sm font-medium text-gray-700 mb-2">
            LinkedIn URL
          </label>
          <input
            id="linkedinUrl"
            type="text"
            placeholder="https://linkedin.com/in/username"
            value={linkedinUrl}
            onChange={handleLinkedinChange}
            onBlur={() => validateUrl(linkedinUrl)}
            className={`block w-full px-4 py-3 bg-gray-50 border ${urlError ? 'border-red-500' : 'border-gray-200'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            disabled={isLoading}
          />
          {urlError && (
            <div className="mt-1 flex items-center text-red-500 text-sm">
              <Icon icon="mdi:alert-circle" className="mr-1" width={16} />
              {urlError}
            </div>
          )}
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? 'Setting up account...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}