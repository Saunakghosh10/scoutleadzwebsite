import Link from "next/link";

export default function VendorSearchSection() {
  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-4">
            <span className="text-blue-500">Make connections</span> <span className="text-gray-700">
              that move<br />
            your business forward.
              </span> 
          </h2>
        </div>

        {/* Requirements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {/* Requirement Card 1 */}
          <div className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition-shadow duration-300">
            <p className="text-gray-700">for logistics service provide</p>
          </div>

          {/* Requirement Card 2 */}
          <div className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition-shadow duration-300">
            <p className="text-gray-700">Looking for logo designer</p>
          </div>

          {/* Requirement Card 3 */}
          <div className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition-shadow duration-300">
            <p className="text-gray-700">Need PR services for startup visibility</p>
          </div>

          {/* Requirement Card 4 */}
          <div className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition-shadow duration-300">
            <p className="text-gray-700">Searching for corporate event planners</p>
          </div>

          {/* Requirement Card 5 */}
          <div className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition-shadow duration-300">
            <p className="text-gray-700">Require IT support</p>
          </div>

          {/* Requirement Card 6 */}
          <div className="bg-gray-50 rounded-2xl p-4 hover:shadow-lg transition-shadow duration-300">
            <p className="text-gray-700">Need clients for video production service</p>
          </div>
        </div>

        {/* Register Button */}
        <div className="text-center mt-12">
          <Link href="/register" className="inline-block px-8 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 font-medium">
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
} 