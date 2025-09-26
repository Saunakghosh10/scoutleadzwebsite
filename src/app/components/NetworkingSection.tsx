import Image from "next/image";

export default function NetworkingSection() {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-24 relative min-h-[500px] overflow-hidden">
          {/* Dotted arc background - using CSS instead of image */}
          <div className="absolute inset-0 z-0 flex items-center justify-center">
            <div className="w-[150%] max-w-none h-[600px] border-[1.5px] border-dashed border-blue-200 rounded-full opacity-40"></div>
          </div>
          
          {/* Center icon */}
          <div className="relative flex justify-center mb-16 z-10">
            <div className="bg-blue-500 rounded-2xl p-5">
              <Image
                src="/assets/growth.png"
                alt="Growth icon"
                width={40}
                height={40}
                className="w-10 h-10"
              />
            </div>
          </div>
          
          {/* Main content */}
          <div className="text-center max-w-4xl mx-auto relative z-10">
            <div className="mb-8">
              <h2 className="networking-heading text-[#1e293b]">
                With Scoutleadz, you spend less time
              </h2>
              <h2 className="networking-heading text-[#1e293b]">
                searching and more time <span className="text-blue-500">networking</span>
              </h2>
              <h2 className="networking-heading text-blue-500">
                with the right businesses.
              </h2>
            </div>
            
            <p className="text-xl text-gray-700 mt-10">
              Connecting businesses through an <span className="text-blue-500 font-semibold">AI-powered agent</span>
            </p>
          </div>
          
          {/* Left icon */}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 ml-4 md:ml-16 lg:ml-24 z-10">
            <div className="bg-white rounded-full p-4 shadow-lg">
              <Image
                src="/assets/mix.png"
                alt="Mix icon"
                width={40}
                height={40}
                className="w-10 h-10"
              />
            </div>
          </div>
          
          {/* Right icon */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 mr-4 md:mr-16 lg:mr-24 z-10">
            <div className="bg-white rounded-full p-4 shadow-lg">
              <Image
                src="/assets/whatsapp.png"
                alt="WhatsApp icon"
                width={40}
                height={40}
                className="w-10 h-10"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 