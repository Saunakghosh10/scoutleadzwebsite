import { Icon } from "@iconify/react";

export default function UserInsights() {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center mb-4">
        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
          <Icon icon="mdi:account" className="text-blue-500" width={20} />
        </div>
        <h2 className="text-xl font-semibold">User Insights</h2>
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500 mb-1">Matches Found</div>
          <div className="text-3xl font-bold text-indigo-900">03</div>
          <div className="text-xs text-gray-400 mt-1">in this week</div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500 mb-1">Connections Accepted</div>
          <div className="text-3xl font-bold text-indigo-900">07</div>
          <div className="text-xs text-gray-400 mt-1">in this week</div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="text-sm text-gray-500 mb-1">Open Requirements</div>
          <div className="text-3xl font-bold text-indigo-900">01</div>
          <div className="text-xs text-gray-400 mt-1">in this week</div>
        </div>
      </div>
    </div>
  );
}