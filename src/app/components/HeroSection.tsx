import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <div className="w-full relative bg-white rounded-b-[2rem]">
      {/* Background pattern - full width */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/background.png"
          alt="Background pattern"
          fill
          style={{ objectFit: "cover", opacity: 0.9 }}
          priority
          className="rounded-b-[2rem]"
        />
      </div>

      {/* Main content - full width */}
      <div className="relative z-10 w-full px-4 pt-32">
        {/* Hero Section */}
        <div className="py-20 text-center">
          <p className="text-lg text-gray-700 mb-6">Find and be found</p>
          <h2 className="hero-heading text-blue-500 mb-2">
            Helping businesses
          </h2>
          <h2 className="hero-heading text-[#1e293b] mb-8">
            find each other
          </h2>
          <p className="text-xl text-gray-700 mb-12">B2B matchmaking powered by AI</p>
          
          {/* Button */}
          <div className="flex justify-center">
            <Link 
              href="/register" 
              className="bg-blue-500 text-white rounded-full py-3 px-8 font-medium hover:bg-blue-600 transition-colors"
            >
              Register for free
            </Link>
          </div>
          <p className="text-sm text-gray-600 mt-2">No card Required</p>

          {/* Features - spread across full width */}
          <div className="flex flex-wrap justify-center gap-12 mt-20 pb-20 w-full">
            {/* Feature items remain the same */}
            <div className="flex items-center">
              <div className="bg-blue-500 rounded-full p-3 mr-3">
                <Image
                  src="/assets/technical.png"
                  alt="No technical Setup"
                  width={24}
                  height={24}
                  className="w-6 h-6 object-contain"
                />
              </div>
              <span className="text-gray-700">No technical Setup</span>
            </div>
            <div className="flex items-center">
              <div className="bg-blue-500 rounded-full p-3 mr-3">
                <Image
                  src="/assets/spam.png"
                  alt="Spam free"
                  width={24}
                  height={24}
                  className="w-6 h-6 object-contain"
                />
              </div>
              <span className="text-gray-700">Spam free</span>
            </div>
            <div className="flex items-center">
              <div className="bg-blue-500 rounded-full p-3 mr-3">
                <Image
                  src="/assets/crown.png"
                  alt="Premium Network"
                  width={24}
                  height={24}
                  className="w-6 h-6 object-contain"
                />
              </div>
              <span className="text-gray-700">Premium Network</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}