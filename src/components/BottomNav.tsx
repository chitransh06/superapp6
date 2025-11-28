import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Receipt, Gift, User } from 'lucide-react';
const navItems = [{
  path: '/',
  icon: Home,
  label: 'Home'
}, {
  path: '/transactions',
  icon: Receipt,
  label: 'Transactions'
}, {
  path: '/rewards',
  icon: Gift,
  label: 'Rewards'
}, {
  path: '/profile',
  icon: User,
  label: 'Profile'
}];
export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  return <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-bottom">
      <div className="max-w-md mx-auto px-2 py-2">
        <div className="flex justify-around items-center">
          {navItems.map(item => {
          const isActive = location.pathname === item.path;
          return <button key={item.path} onClick={() => navigate(item.path)} className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${isActive ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>;
        })}
        </div>
      </div>
    </nav>;
}