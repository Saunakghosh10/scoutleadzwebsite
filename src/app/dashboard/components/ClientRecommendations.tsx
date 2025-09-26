'use client';

import { Icon } from "@iconify/react";

export default function ClientRecommendations() {
  // This would typically fetch data from an API
  const recommendations = [
    {
      id: 1,
      name: "Lorem ipsums",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc diam arcu, porttitor sed dapibus sed, congue vel sapien",
      email: "Lorem.ipsum@gmail.com",
      initial: "L"
    },
    {
      id: 2,
      name: "Lorem ipsums",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc diam arcu, porttitor sed dapibus sed, congue vel sapien",
      email: "Lorem.ipsum@gmail.com",
      initial: "L"
    },
    {
      id: 3,
      name: "Lorem ipsums",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc diam arcu, porttitor sed dapibus sed, congue vel sapien",
      email: "Lorem.ipsum@gmail.com",
      initial: "L"
    },
    {
      id: 4,
      name: "Lorem ipsums",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc diam arcu, porttitor sed dapibus sed, congue vel sapien",
      email: "Lorem.ipsum@gmail.com",
      initial: "L"
    }
  ];

  return (
    <div className="bg-white rounded-lg p-6">
      <div className="mb-2">
        <h2 className="text-xl font-semibold">Client Recommendations</h2>
        <p className="text-sm text-gray-500">Businesses that match your requirements</p>
      </div>

      <div className="space-y-4 mt-6">
        {recommendations.map((recommendation) => (
          <div key={recommendation.id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex justify-between">
              <div>
                <h3 className="font-medium">{recommendation.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{recommendation.description}</p>
                <p className="text-sm text-blue-500 mt-1">{recommendation.email}</p>
              </div>
              <div className="flex space-x-2">
                <button className="text-red-500 hover:bg-red-50 p-1 rounded-md">
                  <Icon icon="mdi:close" width={20} />
                </button>
                <button className="text-blue-500 hover:bg-blue-50 p-1 rounded-md">
                  <Icon icon="mdi:check" width={20} />
                </button>
              </div>
            </div>
            <div className="flex justify-end mt-2">
              <button className="text-blue-500 text-sm hover:underline">
                Connect
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}