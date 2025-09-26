'use client';

import { useState } from 'react';
import { Icon } from "@iconify/react";
import Image from 'next/image';

interface GoalSelectionProps {
  onNext: (goal: string) => void;
}

export default function GoalSelection({ onNext }: GoalSelectionProps) {
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedGoal) {
      onNext(selectedGoal);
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
      
      <h1 className="text-2xl font-bold text-center mb-8">What is your main goal on scoutleadz</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Vendor option */}
          <div 
            className={`relative flex-1 p-6 rounded-lg cursor-pointer transition-all flex flex-col items-center bg-blue-500 text-white ${
              selectedGoal === 'vendor' ? 'ring-2 ring-blue-300' : ''
            }`}
            onClick={() => setSelectedGoal('vendor')}
          >
            <div className="flex flex-col items-center">
              <div className="mb-6 mt-4">
                <Icon icon="ph:user" className="text-white" width={40} height={40} />
              </div>
              <p className="text-center text-white text-lg">Looking for a vendor?</p>
            </div>
            <div className="absolute top-2 right-2">
              {selectedGoal === 'vendor' && (
                <div className="w-4 h-4 bg-green-400 rounded-full"></div>
              )}
            </div>
          </div>
          
          {/* Client option */}
          <div 
            className={`relative flex-1 p-6 rounded-lg cursor-pointer transition-all flex flex-col items-center bg-[#0a1930] text-white ${
              selectedGoal === 'client' ? 'ring-2 ring-blue-300' : ''
            }`}
            onClick={() => setSelectedGoal('client')}
          >
            <div className="flex flex-col items-center">
              <div className="mb-6 mt-4">
                <Icon icon="ph:user-circle" className="text-white" width={40} height={40} />
              </div>
              <p className="text-center text-white text-lg">Looking for a client?</p>
            </div>
            <div className="absolute top-2 right-2">
              {selectedGoal === 'client' && (
                <div className="w-4 h-4 bg-white rounded-full"></div>
              )}
            </div>
          </div>
        </div>
        
        <button
          type="submit"
          disabled={!selectedGoal}
          className={`w-full py-3 px-4 rounded-lg transition-colors ${
            selectedGoal 
              ? 'bg-blue-500 text-white hover:bg-blue-600' 
              : 'bg-gray-200 text-gray-500 cursor-not-allowed'
          }`}
        >
          Continue
        </button>
      </form>
    </div>
  );
}