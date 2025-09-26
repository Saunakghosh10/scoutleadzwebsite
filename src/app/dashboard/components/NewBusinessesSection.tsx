import { Icon } from "@iconify/react";

export default function NewBusinessesSection() {
  // This would typically fetch data from an API
  const businesses = [
    {
      id: 1,
      name: "TechSolutions Inc.",
      industry: "Information Technology",
      location: "San Francisco, CA",
      joinedDate: "2 days ago"
    },
    {
      id: 2,
      name: "Marketing Experts LLC",
      industry: "Marketing & Advertising",
      location: "New York, NY",
      joinedDate: "3 days ago"
    },
    {
      id: 3,
      name: "Creative Design Studio",
      industry: "Design Services",
      location: "Austin, TX",
      joinedDate: "5 days ago"
    },
    {
      id: 4,
      name: "Financial Advisors Group",
      industry: "Financial Services",
      location: "Chicago, IL",
      joinedDate: "1 week ago"
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">New Businesses</h2>
        <p className="text-gray-500 text-sm">Recently joined companies that might interest you</p>
      </div>

      <div className="space-y-4">
        {businesses.map((business) => (
          <div key={business.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium text-gray-800">{business.name}</h3>
                <div className="flex items-center mt-1">
                  <Icon icon="mdi:briefcase-outline" className="text-gray-400 mr-1" width={16} />
                  <p className="text-gray-500 text-sm">{business.industry}</p>
                </div>
                <div className="flex items-center mt-1">
                  <Icon icon="mdi:map-marker-outline" className="text-gray-400 mr-1" width={16} />
                  <p className="text-gray-500 text-sm">{business.location}</p>
                </div>
                <div className="flex items-center mt-1 text-blue-500 text-xs">
                  <Icon icon="mdi:clock-outline" className="mr-1" width={14} />
                  <p>Joined {business.joinedDate}</p>
                </div>
              </div>
              <button className="px-3 py-1 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50">
                Connect
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center">
        <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-50">
          View all businesses
        </button>
      </div>
    </div>
  );
}