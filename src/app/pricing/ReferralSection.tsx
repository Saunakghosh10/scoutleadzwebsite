import Image from "next/image";
import Link from "next/link";

export default function ReferralSection() {
  return (
    <div className="bg-[linear-gradient(180deg,#3970E6_0%,#234EA4_50%,#152132_100%)] rounded-t-[2rem] py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left side content */}
          <div className="w-full lg:w-1/2 text-white mb-8 lg:mb-0">
            {/* Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
              <span className="text-sm font-medium">Refer & Earn - 20% recurring commission</span>
            </div>

            {/* Main heading */}
            <h2 className="text-4xl md:text-5xl font-semibold mb-8 leading-tight">
              Bring businesses you trust into<br />
              the fold and open doors to<br />
              endless opportunities for all.
            </h2>

            {/* CTA Button */}
            <Link 
              href="/referral"
              className="inline-block px-6 py-3 bg-white text-[#3970E6] rounded-full hover:bg-blue-50 transition-colors font-medium"
            >
              Join referral program
            </Link>
          </div>

          {/* Right side image */}
          <div className="w-full lg:w-1/2 relative">
            <Image
              src="/assets/referral.png"
              alt="Referral program illustration"
              width={600}
              height={400}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
} 