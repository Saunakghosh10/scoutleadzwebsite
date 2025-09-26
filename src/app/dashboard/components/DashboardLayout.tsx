"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { Icon } from "@iconify/react";
import Avatar from "./Avatar";
import { useAuth } from "@/app/providers";

// Remove the Image import if it exists

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const userName = user?.first_name ? `${user.first_name} ${user.last_name || ''}`.trim() : 'User';
  const userRole = user?.role || 'User';
  
  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="flex min-h-screen bg-blue-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm">
        {/* Logo and other sidebar content remains unchanged */}

        {/* Navigation */}
        <div className="p-4">
          {/* Getting Started Section */}
          <div className="mb-6 bg-blue-50 p-4 rounded-lg">
            <h3 className="text-base font-medium text-blue-800 mb-3">
              Getting Started
            </h3>
            <ul className="space-y-3">
              <li>
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mr-3">
                    <Icon icon="mdi:check" className="text-white" width={14} />
                  </div>
                  <span className="text-gray-700">Lorem ipsum</span>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full border border-gray-300 mr-3"></div>
                  <span className="text-gray-700">Lorem ipsum</span>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <div className="w-5 h-5 rounded-full border border-gray-300 mr-3"></div>
                  <span className="text-gray-700">Lorem ipsum</span>
                </div>
              </li>
            </ul>

            <button className="mt-4 bg-blue-500 text-white w-full py-2 rounded-md flex items-center justify-center">
              Continue
              <Icon icon="mdi:arrow-right" className="ml-2" width={16} />
            </button>
          </div>

          {/* Main Navigation */}
          <div className="space-y-1">
            <Link
              href="/dashboard"
              className="block py-3 px-4 bg-blue-500 text-white rounded-md text-center"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/clients"
              className="block py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Clients leads
            </Link>
            <Link
              href="/dashboard/vendors"
              className="block py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Vendors leads
            </Link>
            <Link
              href="/dashboard/team"
              className="block py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Team
            </Link>
            <div className="h-6"></div> {/* Spacing as shown in the image */}
            <Link
              href="/dashboard/referrals"
              className="block py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Referrals
            </Link>
            <Link
              href="/dashboard/commissions"
              className="block py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Commissions
            </Link>
            <div className="h-6"></div> {/* Spacing as shown in the image */}
            <Link
              href="/dashboard/settings"
              className="block py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Settings
            </Link>
            <button
              onClick={handleLogout}
              className="w-full text-left py-3 px-4 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header - Updated to match the image */}
        <header className="bg-white shadow-sm py-3 px-6">
          <div className="flex items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-grow max-w-md">
              <div className="flex items-center bg-gray-100 rounded-full px-4 py-2">
                <Icon
                  icon="mdi:magnify"
                  className="text-gray-400 mr-2"
                  width={20}
                />
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-transparent border-none focus:outline-none text-sm w-full"
                />
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {/* Notification Bell */}
              <div className="relative">
                <button className="relative p-1">
                  <div className="relative">
                    <Icon
                      icon="mdi:bell-outline"
                      className="text-gray-600"
                      width={22}
                    />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                      2
                    </span>
                  </div>
                </button>
              </div>

              {/* Language Selector - FIXED: Using inline SVG instead of Image */}
              <div className="flex items-center border border-gray-200 rounded-md px-2 py-1">
                <div className="mr-2 w-5 h-5">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 60 30"
                    width="20"
                    height="20"
                  >
                    <clipPath id="ukflag-a">
                      <path d="M0 0v30h60V0z" />
                    </clipPath>
                    <clipPath id="ukflag-b">
                      <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
                    </clipPath>
                    <g clipPath="url(#ukflag-a)">
                      <path d="M0 0v30h60V0z" fill="#012169" />
                      <path
                        d="M0 0l60 30m0-30L0 30"
                        stroke="#fff"
                        strokeWidth="6"
                      />
                      <path
                        d="M0 0l60 30m0-30L0 30"
                        clipPath="url(#ukflag-b)"
                        stroke="#C8102E"
                        strokeWidth="4"
                      />
                      <path
                        d="M30 0v30M0 15h60"
                        stroke="#fff"
                        strokeWidth="10"
                      />
                      <path
                        d="M30 0v30M0 15h60"
                        stroke="#C8102E"
                        strokeWidth="6"
                      />
                    </g>
                  </svg>
                </div>
                <span className="text-sm font-medium">English</span>
                <Icon
                  icon="mdi:chevron-down"
                  className="ml-1 text-gray-500"
                  width={16}
                />
              </div>

              {/* User Profile */}
              <div className="flex items-center">
                <div className="mr-3">
                  <div className="font-medium text-sm">{userName}</div>
                  <div className="text-xs text-gray-500">{userRole}</div>
                </div>
                <Avatar
                  src="/assets/avatar1.png"
                  alt="User avatar"
                  initial={userName.charAt(0)}
                  size={36}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main>{children}</main>
      </div>
    </div>
  );
}
