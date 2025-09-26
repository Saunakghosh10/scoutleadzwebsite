'use client';

import { useState, useEffect } from 'react';
import { Icon } from "@iconify/react";
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getSession, loginUser } from '@/auth/client';

interface CongratulationsProps {
  userName?: string;
}

export default function Congratulations({ userName }: CongratulationsProps) {
  const router = useRouter();
  const [referralLink, setReferralLink] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState(''); 
  
  // WhatsApp sharing link with pre-formatted message
  const whatsappLink = "https://wa.me/16468468859?text=Hello";
  
  // Check if user is already authenticated
  useEffect(() => {
    console.log("Checking session and userName:", userName);
    // Set the display name - prioritize the name passed as prop
    if (userName) {
      setDisplayName(userName);
    } else {
      // No need to check session or login, just use a generic name
      setDisplayName('User');
    }
    
    // Skip login attempt since we know it's failing
    // No need to call loginUser here
  }, [userName]);
  
  const handleGetReferralLink = () => {
    // In a real application, you would generate this link from your backend
    setReferralLink('https://scoutleadz.com/ref/lokesh123');
  };
  
  const handleGoToDashboard = () => {
    // Open WhatsApp link in a new tab
    window.open(whatsappLink, '_blank');
    
    // Explicitly prevent any further navigation or redirection
    return false;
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
      
      {/* Celebration icon */}
      <div className="flex justify-center mb-4">
        <Image 
          src="/assets/congo.png" 
          alt="Celebration" 
          width={60} 
          height={60}
          className="object-contain"
        />
      </div>
      
      {/* Congratulations message */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-500 mb-2">
          Congratulations! {displayName}
        </h1>
        <p className="text-gray-700">
          Your requirement has been uploaded, we will start sharing the leads<br />
          on your WhatsApp
        </p>
      </div>
      
      {/* Referral program section */}
      <div className="bg-blue-50 rounded-lg p-6 mb-4">
        <h2 className="text-2xl font-bold text-blue-500 text-center mb-4">Refer & earn</h2>
        <p className="text-gray-700 text-center mb-6">
          Join the Scoutleadz referral program and get a chance<br />
          to earn money.
        </p>
        
        {referralLink ? (
          <div className="bg-gray-100 p-3 rounded-lg mb-4 text-center">
            <p className="text-gray-800 break-all">{referralLink}</p>
          </div>
        ) : (
          <button
            onClick={handleGetReferralLink}
            className="w-full bg-[#0a1930] text-white py-3 px-4 rounded-lg hover:bg-blue-900 transition-colors mb-4"
          >
            Get your unique referral link
          </button>
        )}
        
        <div className="text-center text-gray-700">
          <p className="mb-1">20% recurring commission</p>
          <p>$10 signup discount</p>
        </div>
      </div>
      
      {/* Button text updated to reflect WhatsApp redirect */}
      <button
        onClick={handleGoToDashboard}
        className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors mt-4"
      >
        Continue to WhatsApp
      </button>
    </div>
  );
}