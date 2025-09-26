import { Icon } from "@iconify/react";

export default function PlatformInsights() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
          <Icon icon="mdi:earth" className="text-blue-500" width={20} />
        </div>
        <h2 className="text-xl font-semibold">Platform Insights</h2>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500 mb-1">Matches Found this week</div>
          <div className="text-3xl font-bold text-indigo-900">500</div>
          <div className="text-xs text-gray-400 mt-1">in this week</div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500 mb-1">Connections Active</div>
          <div className="text-3xl font-bold text-indigo-900">40</div>
          <div className="text-xs text-gray-400 mt-1">in last 24 hrs</div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500 mb-1">User Growth</div>
          <div className="text-3xl font-bold text-indigo-900">500</div>
          <div className="text-xs text-gray-400 mt-1">in last 7 days</div>
        </div>
      </div>
    </div>
  );
}