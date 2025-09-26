import { Icon } from "@iconify/react";

export default function RequirementsSection() {
  // This would typically fetch data from an API
  const requirements = [
    {
      id: 1,
      title: "Software Development Partner",
      description: "Looking for a software development company specializing in React and Node.js for a 6-month project",
      status: "Active",
      responses: 4,
      createdAt: "2023-06-15"
    },
    {
      id: 2,
      title: "Digital Marketing Services",
      description: "Need a digital marketing agency for SEO, content marketing, and social media management",
      status: "Active",
      responses: 7,
      createdAt: "2023-06-10"
    },
    {
      id: 3,
      title: "UI/UX Design Consultation",
      description: "Seeking a UI/UX designer for redesigning our web application interface",
      status: "Closed",
      responses: 12,
      createdAt: "2023-05-28"
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Your Requirements</h2>
          <p className="text-gray-500 text-sm">Manage your business requirements</p>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center">
          <Icon icon="mdi:plus" className="mr-1" width={20} />
          New Requirement
        </button>
      </div>

      <div className="space-y-4">
        {requirements.map((requirement) => (
          <div key={requirement.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center">
                  <h3 className="font-medium text-gray-800">{requirement.title}</h3>
                  <span className={`ml-3 text-xs px-2 py-1 rounded-full ${
                    requirement.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {requirement.status}
                  </span>
                </div>
                <p className="text-gray-500 text-xs mt-1">Created on {requirement.createdAt}</p>
                <p className="text-gray-600 text-sm mt-2">{requirement.description}</p>
              </div>
              <div className="bg-blue-50 px-3 py-2 rounded-lg">
                <span className="text-blue-800 font-medium">{requirement.responses}</span>
                <span className="text-blue-600 text-sm"> responses</span>
              </div>
            </div>
            <div className="flex justify-end mt-4 space-x-3">
              <button className="text-sm text-blue-500 hover:text-blue-700 flex items-center">
                View responses
                <Icon icon="mdi:arrow-right" className="ml-1" width={16} />
              </button>
              <button className="text-sm text-gray-500 hover:text-gray-700 flex items-center">
                Edit
                <Icon icon="mdi:pencil" className="ml-1" width={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50">
          View all requirements
        </button>
      </div>
    </div>
  );
}