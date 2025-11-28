import React, { useState } from 'react';
import { X, Plus, Minus } from 'lucide-react';
interface SplitBillModalProps {
  onClose: () => void;
}
const contacts = [{
  id: 1,
  name: 'Priya Sharma',
  avatar: 'PS',
  selected: false
}, {
  id: 2,
  name: 'Rahul Verma',
  avatar: 'RV',
  selected: false
}, {
  id: 3,
  name: 'Anjali Gupta',
  avatar: 'AG',
  selected: false
}];
export function SplitBillModal({
  onClose
}: SplitBillModalProps) {
  const [amount, setAmount] = useState('');
  const [selectedContacts, setSelectedContacts] = useState<number[]>([]);
  const toggleContact = (id: number) => {
    setSelectedContacts(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]);
  };
  const splitAmount = amount && selectedContacts.length > 0 ? (parseFloat(amount) / (selectedContacts.length + 1)).toFixed(2) : '0';
  return <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Split Bill</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Total Amount
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 text-xl">
                ₹
              </span>
              <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0" className="w-full pl-10 pr-4 py-4 text-2xl font-semibold bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Split With
            </label>
            <div className="space-y-2">
              {contacts.map(contact => <button key={contact.id} onClick={() => toggleContact(contact.id)} className={`w-full rounded-xl p-4 flex items-center justify-between transition-colors ${selectedContacts.includes(contact.id) ? 'bg-pink-50 border-2 border-pink-500' : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-semibold text-sm">
                      {contact.avatar}
                    </div>
                    <p className="font-medium text-gray-900">{contact.name}</p>
                  </div>
                  {selectedContacts.includes(contact.id) && <div className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>}
                </button>)}
            </div>
          </div>

          {selectedContacts.length > 0 && amount && <div className="bg-pink-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-gray-600 mb-1">Each person pays</p>
              <p className="text-2xl font-bold text-pink-600">₹{splitAmount}</p>
              <p className="text-xs text-gray-500 mt-1">
                Split between {selectedContacts.length + 1} people
              </p>
            </div>}

          <button onClick={onClose} disabled={!amount || selectedContacts.length === 0} className="w-full py-4 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors">
            Split Bill
          </button>
        </div>
      </div>
    </div>;
}