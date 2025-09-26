import Link from "next/link";
import Navbar from "../components/Navbar";
import { Icon } from "@iconify/react";
import FooterSection from "./FooterSection";
import ReferralSection from "./ReferralSection";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <div className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-semibold mb-4">
              <span className="text-[#0a1930]">Simple pricing with </span>
              <span className="text-[#2563EB]">no surprises</span>
            </h1>
            <p className="text-lg text-[#64748B]">
              What you see is what you pay and get
            </p>
          </div>
          
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Free Plan */}
            <div className="bg-[#0a1930] rounded-[32px] p-8 text-white">
              <h2 className="text-[32px] font-bold mb-4">Free</h2>
              <div className="flex items-baseline mb-4">
                <span className="text-2xl font-bold">₹0</span>
                <span className="text-sm text-gray-300 ml-1">/recommendation</span>
              </div>
              
              <div className="mb-8">
                <p className="text-lg font-medium mb-1">Up to</p>
                <p className="text-sm text-gray-300">5 Recommendations monthly</p>
              </div>
              
              <div className="bg-[#152132] rounded-2xl p-6 mb-8">
                <h3 className="font-medium mb-4">Features</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-green-400 mt-1 mr-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm">Receive relevant vendor recommendations</p>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-green-400 mt-1 mr-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm">Communication starts after mutual approval</p>
                  </div>
                </div>
              </div>
              
              <Link 
                href="/register" 
                className="block w-full py-3 px-6 bg-white text-center text-[#0a1930] rounded-full font-medium hover:bg-gray-100 transition-colors"
              >
                Start for free
              </Link>
            </div>
            
            {/* Pay as you go */}
            <div className="bg-[#2563EB] rounded-[32px] p-8 text-white">
              <h2 className="text-[32px] font-bold mb-4">Pay as you go</h2>
              <div className="flex items-baseline mb-4">
                <span className="text-2xl font-bold">₹150</span>
                <span className="text-sm text-blue-100 ml-1">/recommendation</span>
              </div>
              
              <div className="mb-8">
                <p className="text-lg font-medium mb-1">After</p>
                <p className="text-sm text-blue-100">5 free recommendations</p>
              </div>
              
              <div className="bg-[#4B83FB] rounded-2xl p-6 mb-8">
                <h3 className="font-medium mb-4">Features</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-green-400 mt-1 mr-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm">Receive relevant vendor recommendations</p>
                  </div>
                  <div className="flex items-start">
                    <svg className="w-5 h-5 text-green-400 mt-1 mr-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <p className="text-sm">Communication starts after mutual approval</p>
                  </div>
                </div>
              </div>
              
              <Link 
                href="/register" 
                className="block w-full py-3 px-6 bg-white text-center text-[#2563EB] rounded-full font-medium hover:bg-gray-100 transition-colors"
              >
                Get started
              </Link>
            </div>
          </div>
          
          {/* How It Works Section */}
          <div className="mt-24 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Step 1 */}
              <div className="bg-blue-50 p-8 rounded-xl">
                <div className="flex items-start mb-4">
                  <div className="mr-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon icon="mdi:account-circle" className="text-blue-500 w-8 h-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#1e293b] mb-2">Get yourself registered</h3>
                    <p className="text-gray-600">
                      Fill the form to register and become a part of an exclusive global B2B networking ecosystem.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Step 2 */}
              <div className="bg-blue-50 p-8 rounded-xl">
                <div className="flex items-start mb-4">
                  <div className="mr-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon icon="mdi:message-text" className="text-blue-500 w-8 h-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#1e293b] mb-2">Get Recommendations</h3>
                    <p className="text-gray-600">
                      Whether you&apos;re a client or a vendor, you&apos;ll get the matched recommendation straight to your Whatsapp.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Step 3 */}
              <div className="bg-blue-50 p-8 rounded-xl">
                <div className="flex items-start mb-4">
                  <div className="mr-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Icon icon="mdi:account-group" className="text-blue-500 w-8 h-8" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#1e293b] mb-2">Grow your Network</h3>
                    <p className="text-gray-600">
                      Get connected with relevant businesses and expand your network through meaningful, goal-driven partnerships.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Using the ReferralSection component */}
      <ReferralSection />
      
      {/* Using the FooterSection component */}
      <FooterSection />
    </div>
  );
}