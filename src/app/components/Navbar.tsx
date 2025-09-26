import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      {/* Enhanced glassmorphism container with shorter length */}
      <div className="bg-white/60 backdrop-blur-lg rounded-full max-w-5xl mx-auto shadow-sm border border-white/20">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <span className="text-[22px] font-semibold text-[#1e293b]">
                  Scoutleadz<sup className="text-sm">®</sup>
                </span>
              </Link>
            </div>

            {/* Navigation Links - Centered */}
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/#testimonials" className="text-[#1e293b] hover:text-blue-500 text-sm">
                Testimonials
              </Link>
              <Link href="/pricing" className="text-[#1e293b] hover:text-blue-500 text-sm">
                Pricing
              </Link>
              <Link href="/#faqs" className="text-[#1e293b] hover:text-blue-500 text-sm">
                FAQs
              </Link>
              {/* <Link href="/refer" className="text-[#1e293b] hover:text-blue-500 text-sm">
                Refer & Earn
              </Link> */}
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2">
              {/* Commented out for Login Button for now */}
              {/* <Link 
                href="/login" 
                className="px-5 py-1.5 text-[#1e293b] border border-gray-200 bg-white/80 rounded-full hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Login
              </Link> */}
              <Link 
                href="/register" 
                className="px-5 py-1.5 bg-[#0a2357] text-white rounded-full hover:bg-[#0a2357]/90 transition-colors text-sm font-medium"
              >
                Register for free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}