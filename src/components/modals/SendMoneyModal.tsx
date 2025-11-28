import React, { useState } from 'react';
import { X, Search, User } from 'lucide-react';
interface SendMoneyModalProps {
  onClose: () => void;
}
const contacts = [{
  id: 1,
  name: 'Priya Sharma',
  phone: '+91 98765 43210',
  avatar: 'PS'
}, {
  id: 2,
  name: 'Rahul Verma',
  phone: '+91 98765 43211',
  avatar: 'RV'
}, {
  id: 3,
  name: 'Anjali Gupta',
  phone: '+91 98765 43212',
  avatar: 'AG'
}, {
  id: 4,
  name: 'Vikram Singh',
  phone: '+91 98765 43213',
  avatar: 'VS'
}];
export function SendMoneyModal({
  onClose
}: SendMoneyModalProps) {
  const [step, setStep] = useState<'select' | 'amount'>('select');
  const [selectedContact, setSelectedContact] = useState<(typeof contacts)[0] | null>(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const handleSelectContact = (contact: (typeof contacts)[0]) => {
    setSelectedContact(contact);
    setStep('amount');
  };
  const handleSend = () => {
    // Handle send logic
    onClose();
  };
  return <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">
            {step === 'select' ? 'Send Money' : 'Enter Amount'}
          </h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'select' ? <>
              {/* Search */}
              <div className="relative mb-4">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input type="text" placeholder="Search contacts..." className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>

              {/* Contacts List */}
              <div className="space-y-2">
                {contacts.map(contact => <button key={contact.id} onClick={() => handleSelectContact(contact)} className="w-full bg-gray-50 hover:bg-gray-100 rounded-xl p-4 flex items-center gap-3 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                      {contact.avatar}
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-900">
                        {contact.name}
                      </p>
                      <p className="text-sm text-gray-500">{contact.phone}</p>
                    </div>
                  </button>)}
              </div>
            </> : <>
              {/* Selected Contact */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                  {selectedContact?.avatar}
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {selectedContact?.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {selectedContact?.phone}
                  </p>
                </div>
              </div>

              {/* Amount Input */}
              <div className="mb-4">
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

              {/* Quick Amounts */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[100, 500, 1000, 2000].map(amt => <button key={amt} onClick={() => setAmount(amt.toString())} className="py-2 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-700 transition-colors">
                    ₹{amt}
                  </button>)}
              </div>

              {/* Note */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Add Note (Optional)
                </label>
                <input type="text" value={note} onChange={e => setNote(e.target.value)} placeholder="What's this for?" className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>

              {/* Send Button */}
              <button onClick={handleSend} disabled={!amount} className="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-colors">
                Send ₹{amount || '0'}
              </button>
            </>}
        </div>
      </div>
    </div>;
}