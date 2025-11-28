import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
export function RewardsCard() {
  const navigate = useNavigate();
  return <button onClick={() => navigate('/rewards')} className="w-full bg-white rounded-2xl p-5 shadow-sm border border-blue-100 hover:shadow-md transition-shadow flex items-center justify-between group">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🎁</span>
        <div className="text-left">
          <p className="text-sm text-blue-600 font-medium mb-0.5">
            Rewards Available
          </p>
          <p className="text-xl font-bold text-gray-900">12 Active Offers</p>
        </div>
      </div>
      <ChevronRight className="text-gray-400 group-hover:text-blue-600 transition-colors" size={24} />
    </button>;
}