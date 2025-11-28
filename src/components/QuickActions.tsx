import React from 'react';
import { Send, Download, Scissors, Smartphone, CreditCard, QrCode } from 'lucide-react';
const actions = [{
  icon: Send,
  label: 'Send',
  color: 'bg-orange-500',
  modalKey: 'send'
}, {
  icon: Download,
  label: 'Request',
  color: 'bg-cyan-500',
  modalKey: 'request'
}, {
  icon: Scissors,
  label: 'Split',
  color: 'bg-pink-500',
  modalKey: 'split'
}, {
  icon: Smartphone,
  label: 'Recharge',
  color: 'bg-green-500',
  modalKey: 'recharge'
}, {
  icon: CreditCard,
  label: 'BNPL',
  color: 'bg-blue-500',
  modalKey: 'bnpl'
}, {
  icon: QrCode,
  label: 'Scan',
  color: 'bg-purple-500',
  modalKey: 'scan'
}];
interface QuickActionsProps {
  onActionClick: (modalKey: string) => void;
}
export function QuickActions({
  onActionClick
}: QuickActionsProps) {
  return <div>
      <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-3 gap-3">
        {actions.map(action => <button key={action.label} onClick={() => onActionClick(action.modalKey)} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col items-center gap-3">
            <div className={`${action.color} w-14 h-14 rounded-2xl flex items-center justify-center`}>
              <action.icon className="text-white" size={24} />
            </div>
            <span className="text-sm font-medium text-gray-900">
              {action.label}
            </span>
          </button>)}
      </div>
    </div>;
}