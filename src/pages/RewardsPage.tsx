import React from 'react';
import { Gift, ChevronRight, Clock, Percent } from 'lucide-react';
const offers = [{
  id: 1,
  title: 'Cashback on Recharge',
  description: 'Get 10% cashback on mobile recharges above ₹500',
  cashback: '10%',
  validTill: '31 Dec 2024',
  color: 'bg-blue-50',
  iconColor: 'text-blue-600'
}, {
  id: 2,
  title: 'Shopping Rewards',
  description: 'Earn ₹200 cashback on shopping worth ₹2000+',
  cashback: '₹200',
  validTill: '15 Jan 2025',
  color: 'bg-purple-50',
  iconColor: 'text-purple-600'
}, {
  id: 3,
  title: 'Food Delivery Offer',
  description: 'Get 20% off on food orders above ₹300',
  cashback: '20%',
  validTill: '31 Dec 2024',
  color: 'bg-orange-50',
  iconColor: 'text-orange-600'
}, {
  id: 4,
  title: 'Bill Payment Bonus',
  description: 'Earn ₹50 cashback on electricity bill payments',
  cashback: '₹50',
  validTill: '28 Dec 2024',
  color: 'bg-green-50',
  iconColor: 'text-green-600'
}];
export function RewardsPage() {
  return <div className="px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Rewards</h1>
      <p className="text-gray-600 mb-6">12 active offers available</p>

      {/* Cashback Summary */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 mb-6 text-white">
        <div className="flex items-center gap-2 mb-2">
          <Gift size={20} />
          <p className="text-sm opacity-90">Total Cashback Earned</p>
        </div>
        <h2 className="text-4xl font-bold mb-1">₹1,240</h2>
        <p className="text-sm opacity-75">This month</p>
      </div>

      {/* Offers List */}
      <div className="space-y-3">
        {offers.map(offer => <button key={offer.id} className="w-full bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-shadow text-left group">
            <div className="flex items-start justify-between mb-3">
              <div className={`${offer.color} w-12 h-12 rounded-xl flex items-center justify-center`}>
                <Percent className={offer.iconColor} size={24} />
              </div>
              <span className={`${offer.iconColor} font-bold text-lg`}>
                {offer.cashback}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">{offer.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{offer.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Clock size={14} />
                <span>Valid till {offer.validTill}</span>
              </div>
              <ChevronRight className="text-gray-400 group-hover:text-blue-600 transition-colors" size={20} />
            </div>
          </button>)}
      </div>
    </div>;
}