'use client';

import { useState } from 'react';
import { Icon } from "@iconify/react";
import Image from 'next/image';

interface BusinessDetailsProps {
  onNext: (details: {
    company_name: string;
    website: string;
    offerings: string;
    industry: string;
  }) => void;
  userGoal?: string;
}

export default function BusinessDetails({ onNext, userGoal }: BusinessDetailsProps) {
  const [companyName, setCompanyName] = useState('');
  const [website, setWebsite] = useState('');
  const [description, setDescription] = useState('');
  const [industry, setIndustry] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const validateUrl = (url: string): boolean => {
    if (!url) return true; // Optional field can be empty
    
    // If URL doesn't start with http:// or https://, add https://
    let urlToValidate = url;
    if (!/^https?:\/\//i.test(url)) {
      urlToValidate = 'https://' + url;
    }
    
    try {
      new URL(urlToValidate);
      return true;
    } catch (e) {
      return false;
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!companyName.trim()) {
      setError('Company name is required');
      return;
    }

    if (website && !validateUrl(website)) {
      setError('Please enter a valid website URL');
      return;
    }

    if (!description.trim()) {
      setError('Please describe what your company does');
      return;
    }

    setIsLoading(true);

    try {
      // Format website URL
      let formattedWebsite = website;
      if (website && !/^https?:\/\//i.test(website)) {
        formattedWebsite = 'https://' + website;
      }

      onNext({
        company_name: companyName.trim(),
        website: formattedWebsite.trim(),
        offerings: description.trim(),
        industry: industry.trim()
      });
    } catch (err: any) {
      setError(err.message || 'An error occurred. Please try again.');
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
      
      <h1 className="text-2xl font-bold text-center mb-6">Register profile</h1>
      
      {/* Progress bar */}
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-2">Add business details</p>
        <div className="w-full bg-gray-100 h-2 rounded-full">
          <div className="bg-blue-500 h-2 rounded-full w-2/3"></div>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-md flex items-center">
          <Icon icon="mdi:alert-circle" className="mr-2" width={20} />
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        {/* Company Name */}
        <div className="mb-6">
          <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
            Company Name
          </label>
          <input
            type="text"
            id="companyName"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Name"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isLoading}
          />
        </div>
        
        {/* Company Website */}
        <div className="mb-6">
          <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
            Company website
          </label>
          <input
            type="text"
            id="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="Website URL"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
        </div>
        
        {/* Industry Field */}
        <div className="mb-6">
          <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
            Industry
          </label>
          <input
            type="text"
            id="industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Your industry (e.g. Healthcare, Technology)"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
        </div>
        
        {/* Company Description */}
        <div className="mb-8">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            What does your company do
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description..."
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
            required
            disabled={isLoading}
          />
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className={`w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
        >
          {isLoading ? 'Saving...' : 'Next'}
        </button>
      </form>
    </div>
  );
}