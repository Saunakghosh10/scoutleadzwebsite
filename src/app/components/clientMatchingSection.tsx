import Link from "next/link";
import Image from "next/image";

export default function VendorMatchingSection() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-semibold mb-8">
            <span className="text-[#1e293b]">Matching requirements with </span>
            <span className="text-blue-500">opportunities</span>
          </h2>
          
          {/* Toggle buttons */}
          <div className="flex justify-center space-x-4 mb-16">
            <Link 
              href="#vendor"
              className="px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
            >
              Looking for a vendor?
            </Link>
            <Link 
              href="#client"
              className="px-6 py-3 bg-white text-[#1e293b] border border-gray-200 rounded-full hover:bg-gray-50 transition-colors"
            >
              Looking for a client?
            </Link>
          </div>
        </div>
        
        {/* Vendor search section */}
        <div className="bg-blue-50 rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row gap-10">
            {/* Left side - Steps */}
            <div className="w-full md:w-1/2">
              <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-[#1e293b]">
                Let <span className="text-blue-500">AI find</span> qualified leads for you
              </h3>
              
              <div className="space-y-8">
                {/* Step 1 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    1
                  </div>
                  <div>
                    <p className="text-[#1e293b]">Submit your requirements.</p>
                  </div>
                </div>
                
                {/* Step 2 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    2
                  </div>
                  <div>
                    <p className="text-[#1e293b]">Register your business.</p>
                  </div>
                </div>
                
                {/* Step 3 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    3
                  </div>
                  <div>
                    <p className="text-[#1e293b]">Get AI generated auto-recommendations of qualified vendors straight to your WhatsApp.</p>
                  </div>
                </div>
                
                {/* Step 4 */}
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    4
                  </div>
                  <div>
                    <p className="text-[#1e293b]">Send connection request and chat on WhatsApp, or book a quick meeting through calendly.</p>
                  </div>
                </div>
                
                {/* Submit button */}
                <div>
                  <Link 
                    href="/submit-requirement"
                    className="inline-block px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                  >
                    Submit Requirement
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Right side - Image */}
            <div className="w-full md:w-1/2 flex items-center justify-center">
              <div className="relative w-full max-w-md">
                <Image
                  src="/assets/Motion/magnify.gif"
                  alt="Magnifying glass animation"
                  width={400}
                  height={300}
                  className="object-contain w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}