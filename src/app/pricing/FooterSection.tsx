import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";

export default function FooterSection() {
  return (
    <footer className="bg-[#152132] text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col min-h-[300px]">
          {/* Main Content */}
          <div className="flex-grow">
            {/* Left Side - Logo and Social */}
            <div className="float-left">
              {/* Logo */}
              <div className="mb-8 flex flex-col items-center">
                <div className="mb-4">
                  <Image
                    src="/assets/scoutleadwhite.png"
                    alt="Scoutleadz"
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
                <h2 className="text-2xl font-semibold">Scoutleadz<sup>®</sup></h2>
              </div>
              
              {/* Social Icons */}
              <div className="flex space-x-6">
                <Link href="https://facebook.com" className="text-white hover:text-blue-400">
                  <Icon icon="mdi:facebook" width="28" height="28" />
                </Link>
                <Link href="https://instagram.com" className="text-white hover:text-blue-400">
                  <Icon icon="mdi:instagram" width="28" height="28" />
                </Link>
                <Link href="https://linkedin.com" className="text-white hover:text-blue-400">
                  <Icon icon="mdi:linkedin" width="28" height="28" />
                </Link>
              </div>
            </div>

            {/* Right Side - Navigation */}
            <div className="float-right text-right">
              <div className="flex space-x-32">
                {/* Left Column */}
                <div className="flex flex-col space-y-6">
                  <Link href="/#testimonial" className="text-white hover:text-blue-400">
                    Testimonial
                  </Link>
                  <Link href="/pricing" className="text-white hover:text-blue-400">
                    Pricing
                  </Link>
                  <Link href="/#faqs" className="text-white hover:text-blue-400">
                    FAQs
                  </Link>
                </div>
                {/* Right Column */}
                <div className="flex flex-col space-y-6">
                  <Link href="/terms" className="text-white hover:text-blue-400">
                    Terms & Conditions
                  </Link>
                  <Link href="/privacy-policy" className="text-white hover:text-blue-400">
                    Privacy Policy
                  </Link>
                  <Link href="/refund-policy" className="text-white hover:text-blue-400">
                    Refund Policy
                  </Link>
                  <Link href="/cancellation-policy" className="text-white hover:text-blue-400">
                    Cancellation Policy
                  </Link>
                  <Link href="/contact" className="text-white hover:text-blue-400">
                    Contact
                  </Link>
                </div>
              </div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="mt-16 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Scoutleadz. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}