import { Icon } from "@iconify/react";

export default function VendorRecommendations() {
  // This would typically fetch data from an API
  const recommendations = [
    {
      id: 1,
      name: "Vendor Company A",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc diam arcu, porttitor sed dapibus sed, congue vel sapien",
      category: "Software Development",
      match: "95%"
    },
    {
      id: 2,
      name: "Vendor Company B",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc diam arcu, porttitor sed dapibus sed, congue vel sapien",
      category: "Digital Marketing",
      match: "87%"
    },
    {
      id: 3,
      name: "Vendor Company C",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc diam arcu, porttitor sed dapibus sed, congue vel sapien",
      category: "IT Services",
      match: "82%"
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Vendor Recommendations</h2>
        <p className="text-gray-500 text-sm">Service providers that match your requirements</p>
      </div>

      <div className="space-y-4">
        {recommendations.map((recommendation) => (
          <div key={recommendation.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center">
                  <h3 className="font-medium text-gray-800">{recommendation.name}</h3>
                  <span className="ml-3 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {recommendation.match} match
                  </span>
                </div>
                <p className="text-gray-500 text-xs mt-1">{recommendation.category}</p>
                <p className="text-gray-600 text-sm mt-2">{recommendation.description}</p>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200">
                  <Icon icon="mdi:check" width={20} />
                </button>
                <button className="p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200">
                  <Icon icon="mdi:close" width={20} />
                </button>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <button className="text-sm text-blue-500 hover:text-blue-700 flex items-center">
                View profile
                <Icon icon="mdi:arrow-right" className="ml-1" width={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50">
          Load more
        </button>
      </div>
    </div>
  );
}