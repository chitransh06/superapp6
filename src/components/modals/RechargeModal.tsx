import React, { useState } from 'react';
import { X, Smartphone, Tv } from 'lucide-react';
interface RechargeModalProps {
  onClose: () => void;
}
export function RechargeModal({
  onClose
}: RechargeModalProps) {
  const [type, setType] = useState<'mobile' | 'dth'>('mobile');
  const [number, setNumber] = useState('');
  const [operator, setOperator] = useState('');
  const [amount, setAmount] = useState('');
  const operators = ['Airtel', 'Jio', 'Vi', 'BSNL'];
  const plans = [149, 299, 499, 999];
  return <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Recharge</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex gap-2 mb-6">
            <button onClick={() => setType('mobile')} className={`flex-1 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${type === 'mobile' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
              <Smartphone size={20} />
              Mobile
            </button>
            <button onClick={() => setType('dth')} className={`flex-1 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${type === 'dth' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
              <Tv size={20} />
              DTH
            </button>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {type === 'mobile' ? 'Mobile Number' : 'DTH Number'}
            </label>
            <input type="tel" value={number} onChange={e => setNumber(e.target.value)} placeholder="Enter number" className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Operator
            </label>
            <select value={operator} onChange={e => setOperator(e.target.value)} className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Select operator</option>
              {operators.map(op => <option key={op} value={op}>
                  {op}
                </option>)}
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount
            </label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount" className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
          </div>

          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-2">
              Popular Plans
            </p>
            <div className="grid grid-cols-4 gap-2">
              {plans.map(plan => <button key={plan} onClick={() => setAmount(plan.toString())} className="py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors">
                  ₹{plan}
                </button>)}
            </div>
          </div>

          <button onClick={onClose} disabled={!number || !operator || !amount} className="w-full py-4 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors">
            Recharge Now
          </button>
        </div>
      </div>
    </div>;
}