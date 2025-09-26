"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function VendorMatchingSection() {
  const [activeView, setActiveView] = useState<'vendor' | 'client'>('vendor');

  const renderContent = () => {
    if (activeView === 'vendor') {
      return (
        <div className="bg-gradient-to-r from-[#F7FAFF] via-[#F7FAFF] to-[#B8D4FF] rounded-[26px] p-6 md:p-8 
          w-full md:w-[902px] min-h-[419px] mx-auto overflow-hidden
          md:bg-[linear-gradient(99.63deg,#F7FAFF_18.82%,#B8D4FF_108.14%)]
          bg-[linear-gradient(50.32deg,#F7FAFF_-6.3%,#B8D4FF_86.79%)]"
        >
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-6 text-[#1e293b]">
                Make your vendor <span className="text-blue-500">search easy</span>
              </h3>
              
              <div className="space-y-4 md:space-y-5">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">1</div>
                  <div><p className="text-[#1e293b]">Submit your requirements.</p></div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">2</div>
                  <div><p className="text-[#1e293b]">Register your business.</p></div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">3</div>
                  <div><p className="text-[#1e293b]">Get AI generated auto-recommendations of qualified vendors straight to your WhatsApp.</p></div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">4</div>
                  <div><p className="text-[#1e293b]">Send connection request and chat on WhatsApp, or book a quick meeting through calendly.</p></div>
                </div>
                
                <div>
                  <Link href="/submit-requirement" className="inline-block px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
                    Submit Requirement
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 flex items-center justify-center">
              <div className="relative w-full h-[200px] md:h-[300px]">
                <Image
                  src="/assets/Motion/magnify.gif"
                  alt="Magnifying glass animation"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      return (
        <div className="bg-gradient-to-r from-[#F7FAFF] via-[#F7FAFF] to-[#B8D4FF] rounded-[26px] p-6 md:p-8 
          w-full md:w-[902px] min-h-[419px] mx-auto overflow-hidden
          md:bg-[linear-gradient(99.63deg,#F7FAFF_18.82%,#B8D4FF_108.14%)]
          bg-[linear-gradient(50.32deg,#F7FAFF_-6.3%,#B8D4FF_86.79%)]"
        >
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            <div className="w-full md:w-1/2">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-6 text-[#1e293b]">
                Let <span className="text-blue-500">AI find</span> qualified leads for you
              </h3>
              
              <div className="space-y-4 md:space-y-5">
                <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">1</div>
                <div><p>Register your business.</p></div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">2</div>
                  <div><p>List your business offerings.</p></div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">3</div>
                  <div><p>Let AI match your clients and auto-recommendations of qualified clients visiting looking for your services directly to your WhatsApp.</p></div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">4</div>
                  <div><p>Send connection request and chat on WhatsApp, or book a quick meeting through calendly.</p></div>
                </div>
                
                <div>
                  <Link href="/register" className="inline-block px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
                    Register for free
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 flex items-center justify-center">
              <div className="relative w-full h-[300px] md  :h-[400px]">
                <Image
                  src="/assets/Motion/radar.gif"
                  alt="AI Connection Preview"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold mb-8">
            <span className="text-[#1e293b]">Matching requirements with </span>
            <span className="text-blue-500">opportunities</span>
          </h2>
          
          <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4 mb-16">
            <button 
              onClick={() => setActiveView('vendor')}
              className={`px-8 py-3 rounded-full transition-colors text-sm md:text-base ${
                activeView === 'vendor' 
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-lg' 
                  : 'bg-gradient-to-r from-[#F7FAFF] to-[#EDF4FF] text-[#1e293b] border border-[#E5E7EB] hover:shadow-md'
              }`}
            >
              Looking for a vendor?
            </button>
            <button 
              onClick={() => setActiveView('client')}
              className={`px-8 py-3 rounded-full transition-colors text-sm md:text-base ${
                activeView === 'client' 
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-lg' 
                  : 'bg-gradient-to-r from-[#F7FAFF] to-[#EDF4FF] text-[#1e293b] border border-[#E5E7EB] hover:shadow-md'
              }`}
            >
              Looking for a client?
            </button>
          </div>
        </div>
        
        <div className="flex justify-center">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}