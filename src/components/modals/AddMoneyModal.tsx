import React, { useState } from 'react';
import { X, CreditCard, Building2, Wallet } from 'lucide-react';
interface AddMoneyModalProps {
  onClose: () => void;
}
export function AddMoneyModal({
  onClose
}: AddMoneyModalProps) {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'card' | 'bank' | 'upi'>('upi');
  const quickAmounts = [500, 1000, 2000, 5000];
  return <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Add Money</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-xl">
                ₹
              </span>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0" className="w-full pl-10 pr-4 py-4 text-2xl font-semibold bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-2">Quick Add</p>
            <div className="grid grid-cols-4 gap-2">
              {quickAmounts.map(amt => <button key={amt} onClick={() => setAmount(amt.toString())} className="py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors">
                  ₹{amt}
                </button>)}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-3">
              Payment Method
            </p>
            <div className="space-y-2">
              <button onClick={() => setMethod('upi')} className={`w-full p-4 rounded-xl flex items-center gap-3 transition-colors ${method === 'upi' ? 'bg-blue-50 border-2 border-blue-500' : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'}`}>
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <Wallet className="text-blue-600" size={20} />
                </div>
                <div className="text-left flex-1">
                  <p className="font-medium text-gray-900">UPI</p>
                  <p className="text-sm text-gray-500">
                    Google Pay, PhonePe, Paytm
                  </p>
                </div>
                {method === 'upi' && <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>}
              </button>

              <button onClick={() => setMethod('card')} className={`w-full p-4 rounded-xl flex items-center gap-3 transition-colors ${method === 'card' ? 'bg-blue-50 border-2 border-blue-500' : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'}`}>
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <CreditCard className="text-green-600" size={20} />
                </div>
                <div className="text-left flex-1">
                  <p className="font-medium text-gray-900">Debit/Credit Card</p>
                  <p className="text-sm text-gray-500">
                    Visa, Mastercard, RuPay
                  </p>
                </div>
                {method === 'card' && <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>}
              </button>

              <button onClick={() => setMethod('bank')} className={`w-full p-4 rounded-xl flex items-center gap-3 transition-colors ${method === 'bank' ? 'bg-blue-50 border-2 border-blue-500' : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'}`}>
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Building2 className="text-purple-600" size={20} />
                </div>
                <div className="text-left flex-1">
                  <p className="font-medium text-gray-900">Net Banking</p>
                  <p className="text-sm text-gray-500">All major banks</p>
                </div>
                {method === 'bank' && <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>}
              </button>
            </div>
          </div>

          <button onClick={onClose} disabled={!amount} className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors">
            Add ₹{amount || '0'}
          </button>
        </div>
      </div>
    </div>;
}