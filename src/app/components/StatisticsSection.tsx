import Image from "next/image";

export default function StatisticsSection() {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main content container with gradient background from white to blue */}
        <div className="relative bg-gradient-to-b from-white to-blue-50 rounded-3xl p-8 md:p-12 overflow-hidden">
          {/* Content with relative positioning */}
          <div className="relative z-10">
            {/* Large 60% outline in background - positioned above text */}
            <div className="mb-8 flex justify-center">
              <Image
                src="/assets/60.png"
                alt="60 percent"
                width={500}
                height={200}
                className="w-auto h-auto max-w-full"
                priority
              />
            </div>

            {/* Main heading */}
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-semibold leading-tight">
                <span className="text-[#1e293b]">With Scoutleadz, </span>
                <span className="text-blue-500">businesses save 60% </span>
                <span className="text-[#1e293b]">of outbound time by connecting instantly with qualified leads in real-time</span>
              </h2>
            </div>

            {/* Stats bar */}
            <div className="mt-12">
              <div className="bg-white rounded-2xl shadow-sm flex flex-col md:flex-row">
                {/* Stat 1 */}
                <div className="flex-1 text-center py-6 px-6 border-b md:border-b-0 md:border-r border-gray-100">
                  <h3 className="text-blue-500 text-4xl md:text-5xl font-bold mb-1">500+</h3>
                  <p className="text-gray-600 text-sm">B2B matches made</p>
                </div>

                {/* Stat 2 */}
                <div className="flex-1 text-center py-6 px-6 border-b md:border-b-0 md:border-r border-gray-100">
                  <h3 className="text-[#1e293b] text-xl md:text-2xl font-semibold mb-1">Up to 80%</h3>
                  <p className="text-gray-600 text-sm">Reduction in lead acquisition costs</p>
                </div>

                {/* Stat 3 */}
                <div className="flex-1 text-center py-6 px-6 border-b md:border-b-0 md:border-r border-gray-100">
                  <h3 className="text-blue-500 text-4xl md:text-5xl font-bold mb-1">100+</h3>
                  <p className="text-gray-600 text-sm">B2B deals made</p>
                </div>

                {/* Stat 4 */}
                <div className="flex-1 text-center py-6 px-6">
                  <h3 className="text-[#1e293b] text-xl md:text-2xl font-semibold mb-1">95%+ Conversion Rate</h3>
                  <p className="text-gray-600 text-sm">with curated connections</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}