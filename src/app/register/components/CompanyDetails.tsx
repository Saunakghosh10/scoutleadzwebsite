'use client';

import { useState } from 'react';
import { Icon } from "@iconify/react";

interface CompanyDetailsProps {
  onNext: (companyDetails: {
    company_name: string;
    website: string;
    offerings: string;
    industry: string;
  }) => void;
}

export default function CompanyDetails({ onNext }: CompanyDetailsProps) {
  const [companyName, setCompanyName] = useState('');
  const [website, setWebsite] = useState('');
  const [offerings, setOfferings] = useState('');
  const [industry, setIndustry] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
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

    if (!offerings.trim()) {
      setError('Please describe what your company offers');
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
        offerings: offerings.trim(),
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
        <Icon icon="mdi:building" className="text-blue-500" width={48} />
      </div>

      <h1 className="text-2xl font-bold text-center mb-6">Company Details</h1>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-500 rounded-md flex items-center">
          <Icon icon="mdi:alert-circle" className="mr-2" width={20} />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Enter your company name"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            disabled={isLoading}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">
            Company Website
          </label>
          <input
            id="website"
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="Enter your company website"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="offerings" className="block text-sm font-medium text-gray-700 mb-2">
            What does your company do?
          </label>
          <textarea
            id="offerings"
            value={offerings}
            onChange={(e) => setOfferings(e.target.value)}
            placeholder="Describe your company's products or services"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]"
            required
            disabled={isLoading}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
            Industry
          </label>
          <input
            type="text"
            id="industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="Enter your industry"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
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