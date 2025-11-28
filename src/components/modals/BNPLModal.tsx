import React, { useState } from 'react';
import { X, CreditCard, Calendar } from 'lucide-react';
interface BNPLModalProps {
  onClose: () => void;
}
export function BNPLModal({
  onClose
}: BNPLModalProps) {
  const [amount, setAmount] = useState('');
  const [tenure, setTenure] = useState('3');
  const calculateEMI = () => {
    if (!amount) return '0';
    const emi = parseFloat(amount) / parseInt(tenure);
    return emi.toFixed(2);
  };
  return <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Buy Now Pay Later</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 mb-6 text-white">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={24} />
              <p className="text-sm opacity-90">Available Credit</p>
            </div>
            <p className="text-3xl font-bold">₹50,000</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Purchase Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-xl">
                ₹
              </span>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0" className="w-full pl-10 pr-4 py-4 text-2xl font-semibold bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Repayment Tenure
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['3', '6', '12'].map(months => <button key={months} onClick={() => setTenure(months)} className={`py-3 rounded-xl font-medium transition-colors ${tenure === months ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}>
                  {months} months
                </button>)}
            </div>
          </div>

          {amount && <div className="bg-blue-50 rounded-xl p-4 mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={18} className="text-blue-600" />
                <p className="text-sm font-medium text-gray-700">Monthly EMI</p>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                ₹{calculateEMI()}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                For {tenure} months • 0% interest
              </p>
            </div>}

          <button onClick={onClose} disabled={!amount} className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors">
            Proceed with BNPL
          </button>

          <p className="text-xs text-gray-500 text-center mt-4">
            No hidden charges • Instant approval • Flexible repayment
          </p>
        </div>
      </div>
    </div>;
}