import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
interface BalanceCardProps {
  onAddMoney: () => void;
}
export function BalanceCard({
  onAddMoney
}: BalanceCardProps) {
  const [isVisible, setIsVisible] = useState(true);
  return <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm text-gray-600 mb-2">Total Balance</p>
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-bold text-gray-900">
              {isVisible ? '₹45,280' : '₹••,•••'}
            </h1>
            <button onClick={() => setIsVisible(!isVisible)} className="text-gray-400 hover:text-gray-600 transition-colors">
              {isVisible ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
          </div>
        </div>
        <button onClick={onAddMoney} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors">
          Add Money
        </button>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <span className="text-green-600">🎁</span>
        <span className="text-gray-600">Cashback earned:</span>
        <span className="font-semibold text-gray-900">₹1,240</span>
      </div>
    </div>;
}