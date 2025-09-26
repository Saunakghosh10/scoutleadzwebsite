'use client';

import { useState } from 'react';
import { Icon } from "@iconify/react";
import Image from 'next/image';

interface RequirementSubmissionProps {
  onNext: (data: { requirement_description: string; budget: string }) => void;
}

export default function RequirementSubmission({ onNext }: RequirementSubmissionProps) {
  const [requirement, setRequirement] = useState('');
  const [budget, setBudget] = useState('');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send the data to parent component
    onNext({
      requirement_description: requirement.trim(),
      budget: budget.trim()
    });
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
      
      <h1 className="text-2xl font-bold text-center mb-6">Submit your requirement</h1>
      
      {/* Progress bar */}
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-2">Requirement details</p>
        <div className="w-full bg-gray-100 h-2 rounded-full">
          <div className="bg-blue-500 h-2 rounded-full w-1/3"></div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        {/* Requirement input */}
        <div className="mb-6">
          <label htmlFor="requirement" className="block text-sm font-medium text-gray-700 mb-2">
            what do you need
          </label>
          <textarea
            id="requirement"
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder="e.g. Searching for logistics service provide"
            className="block w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
            required
          />
        </div>
        
        {/* Budget input */}
        <div className="mb-8">
          <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
            Suggest your budget (optional)
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-500">$</span>
            </div>
            <input
              type="text"
              id="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="block w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder=""
            />
          </div>
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Next
        </button>
      </form>
    </div>
  );
}