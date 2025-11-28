import React from 'react';
import { User, CreditCard, Bell, Lock, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
const menuItems = [{
  icon: User,
  label: 'Personal Information',
  color: 'text-blue-600'
}, {
  icon: CreditCard,
  label: 'Payment Methods',
  color: 'text-green-600'
}, {
  icon: Bell,
  label: 'Notifications',
  color: 'text-purple-600'
}, {
  icon: Lock,
  label: 'Security & Privacy',
  color: 'text-orange-600'
}, {
  icon: HelpCircle,
  label: 'Help & Support',
  color: 'text-cyan-600'
}];
export function ProfilePage() {
  return <div className="px-4 py-6">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl p-6 mb-6 border border-gray-100">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white text-2xl font-bold">
            AS
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Amit Sharma</h2>
            <p className="text-gray-600">amit.sharma@email.com</p>
            <p className="text-sm text-gray-500 mt-1">+91 98765 43210</p>
          </div>
        </div>
        <button className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm font-medium text-gray-700 transition-colors">
          Edit Profile
        </button>
      </div>

      {/* Menu Items */}
      <div className="space-y-2 mb-6">
        {menuItems.map(item => <button key={item.label} className="w-full bg-white rounded-xl p-4 border border-gray-100 hover:shadow-md transition-shadow flex items-center justify-between group">
            <div className="flex items-center gap-3">
              <item.icon className={item.color} size={22} />
              <span className="font-medium text-gray-900">{item.label}</span>
            </div>
            <ChevronRight className="text-gray-400 group-hover:text-blue-600 transition-colors" size={20} />
          </button>)}
      </div>

      {/* Logout Button */}
      <button className="w-full bg-white rounded-xl p-4 border border-red-100 hover:bg-red-50 transition-colors flex items-center justify-center gap-2 text-red-600 font-medium">
        <LogOut size={20} />
        <span>Logout</span>
      </button>

      {/* App Version */}
      <p className="text-center text-sm text-gray-500 mt-6">Version 2.4.1</p>
    </div>;
}