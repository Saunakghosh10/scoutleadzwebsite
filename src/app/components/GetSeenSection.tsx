"use client";

import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Link from "next/link";

export default function GetSeenSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const titles = ["Get Seen", "Get Connected", "Get Growing"];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % 3);
    }, 8000); // 8 seconds interval

    return () => clearInterval(interval);
  }, []);

  // Handle click on title
  const handleTitleClick = (index: number) => {
    setActiveIndex(index);
  };

  const renderContent = () => {
    switch (activeIndex) {
      case 0: // Get Seen
        return (
          <div className="content-box bg-blue-500 rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 relative z-10">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-sm font-medium text-white">Be where opportunities are</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
                  Your business is always active, searchable, and ready to be recommended to the right people, even while you focus on your work
                </h3>
                <Link href="/register" className="inline-block bg-white text-blue-500 rounded-full px-8 py-3 font-medium hover:bg-blue-50 transition-colors mt-2">
                  Register for free
                </Link>
                <div className="mt-8 flex items-center text-white">
                  <Icon icon="ph:rocket-launch" className="mr-2" width={20} />
                  <span className="text-sm">Boosts your business visibility</span>
                </div>
              </div>
              <div className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="relative w-[130%] h-[130%] scale-120 transform">
                  <Image src="/assets/Motion/floatingtext.gif" alt="Floating text animation" fill className="object-cover" priority />
                </div>
              </div>
            </div>
          </div>
        );

      case 1: // Get Connected
        return (
          <div className="content-box bg-[#0a2357] rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 relative z-10">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-sm font-medium text-white">Get introduced to the right people</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
                  Based on the requirement our smart AI agent finds the right B2B connections for your business and send recommendation to your WhatsApp in real time
                </h3>
                <Link href="/register" className="inline-block bg-white text-blue-500 rounded-full px-8 py-3 font-medium hover:bg-blue-50 transition-colors mt-2">
                  Register for free
                </Link>
                <div className="mt-8 flex items-center text-white">
                  <Icon icon="ph:chat-circle" className="mr-2" width={20} />
                  <span className="text-sm">Conversation ready, qualified B2B leads</span>
                </div>
              </div>
              <div className="relative h-[400px]">
                <Image src="/assets/Motion/connect.gif" alt="AI Connection Preview" fill className="object-contain" />
              </div>
            </div>
          </div>
        );

      case 2: // Get Growing
        return (
          <div className="content-box bg-blue-500 rounded-3xl p-10 md:p-16 relative overflow-hidden">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 relative z-10">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-sm font-medium text-white">Expand your network</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
                  Build meaningful partnerships with premier businesses, within a b2b network where communication starts after mutual approval.
                </h3>
                <Link href="/register" className="inline-block bg-white text-blue-500 rounded-full px-8 py-3 font-medium hover:bg-blue-50 transition-colors mt-2">
                  Register for free
                </Link>
                <div className="mt-8 flex items-center text-white">
                  <Icon icon="ph:handshake" className="mr-2" width={20} />
                  <span className="text-sm">No Spam, Secure WhatsApp connection</span>
                </div>
              </div>
              <div className="relative h-[400px]">
                <Image src="/assets/Motion/textMsg.gif" alt="WhatsApp Connection Preview" fill className="object-contain" />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="py-12 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 bg-white z-10">
        <h2 className="text-4xl md:text-6xl font-semibold text-center flex flex-wrap justify-center gap-x-4">
          {titles.map((title, index) => (
            <span
              key={title}
              onClick={() => handleTitleClick(index)}
              className={`transition-colors duration-300 cursor-pointer hover:text-blue-400 ${
                index === activeIndex ? "text-blue-500" : "text-gray-300"
              }`}
            >
              {title}
              {index < titles.length - 1 && index !== activeIndex && "."}
            </span>
          ))}
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-4 lg:px-4 mt-4">
        <div className="transition-all duration-500 ease-in-out">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}