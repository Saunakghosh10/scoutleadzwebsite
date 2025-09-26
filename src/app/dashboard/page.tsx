"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from './components/DashboardLayout';
import UserInsights from './components/UserInsights';
import PlatformInsights from './components/PlatformInsights';
import ClientRecommendations from './components/ClientRecommendations';
import VendorRecommendations from './components/VendorRecommendations';
import RequirementsSection from './components/RequirementsSection';
import NewBusinessesSection from './components/NewBusinessesSection';
import { useAuth } from '@/app/providers';

export default function Dashboard() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('client');
  
  // Check authentication on component mount
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [loading, user, router]);
  
  // Show loading state while checking auth
  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-blue-50">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-2 text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }
  
  return (
    <DashboardLayout>
      <div className="p-6 bg-blue-50">
        <h1 className="text-3xl font-semibold mb-8">Workspace</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <UserInsights />
          <PlatformInsights />
        </div>
        
        <div className="mb-8">
          {/* Tab buttons */}
          <div className="flex mb-4">
            <button 
              className={`px-4 py-2 rounded-md ${activeTab === 'client' ? 'bg-blue-500 text-white' : 'bg-white border border-gray-300 text-gray-700'}`}
              onClick={() => setActiveTab('client')}
            >
              Client recommendation
            </button>
            <button 
              className={`px-4 py-2 rounded-md ml-4 ${activeTab === 'vendor' ? 'bg-blue-500 text-white' : 'bg-white border border-gray-300 text-gray-700'}`}
              onClick={() => setActiveTab('vendor')}
            >
              Vendor recommendation
            </button>
            <button 
              className={`px-4 py-2 rounded-md ml-auto ${activeTab === 'requirements' ? 'bg-blue-500 text-white' : 'bg-white border border-gray-300 text-gray-700'}`}
              onClick={() => setActiveTab('requirements')}
            >
              Requirements
            </button>
            <button 
              className={`px-4 py-2 rounded-md ml-4 ${activeTab === 'businesses' ? 'bg-blue-500 text-white' : 'bg-white border border-gray-300 text-gray-700'}`}
              onClick={() => setActiveTab('businesses')}
            >
              New businesses
            </button>
          </div>
          
          {/* Tab content */}
          {activeTab === 'client' && <ClientRecommendations />}
          {activeTab === 'vendor' && <VendorRecommendations />}
          {activeTab === 'requirements' && <RequirementsSection />}
          {activeTab === 'businesses' && <NewBusinessesSection />}
        </div>
      </div>
    </DashboardLayout>
  );
}