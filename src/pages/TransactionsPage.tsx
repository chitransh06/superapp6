import React, { useState } from 'react';
import { Search, Filter, User, Smartphone, ShoppingBag, Utensils, Car, Home } from 'lucide-react';
const allTransactions = [{
  id: 1,
  name: 'Priya Sharma',
  date: 'Today, 2:30 PM',
  amount: -500,
  type: 'person',
  category: 'Transfer'
}, {
  id: 2,
  name: 'Rahul Verma',
  date: 'Today, 11:15 AM',
  amount: 1200,
  type: 'person',
  category: 'Received'
}, {
  id: 3,
  name: 'Airtel Mobile',
  date: '26 Nov, 6:45 PM',
  amount: -299,
  type: 'service',
  category: 'Recharge'
}, {
  id: 4,
  name: 'Amazon',
  date: '25 Nov, 3:20 PM',
  amount: -1499,
  type: 'shopping',
  category: 'Shopping'
}, {
  id: 5,
  name: 'Swiggy',
  date: '25 Nov, 9:30 PM',
  amount: -385,
  type: 'food',
  category: 'Food'
}, {
  id: 6,
  name: 'Uber',
  date: '24 Nov, 8:15 AM',
  amount: -120,
  type: 'transport',
  category: 'Transport'
}, {
  id: 7,
  name: 'Electricity Bill',
  date: '23 Nov, 4:00 PM',
  amount: -850,
  type: 'utility',
  category: 'Bills'
}, {
  id: 8,
  name: 'Salary Credit',
  date: '1 Nov, 12:00 AM',
  amount: 45000,
  type: 'person',
  category: 'Received'
}];
const categoryIcons: Record<string, any> = {
  person: User,
  service: Smartphone,
  shopping: ShoppingBag,
  food: Utensils,
  transport: Car,
  utility: Home
};
export function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const filteredTransactions = allTransactions.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || selectedFilter === 'sent' && t.amount < 0 || selectedFilter === 'received' && t.amount > 0;
    return matchesSearch && matchesFilter;
  });
  return <div className="px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Transactions</h1>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input type="text" placeholder="Search transactions..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {['all', 'sent', 'received'].map(filter => <button key={filter} onClick={() => setSelectedFilter(filter)} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedFilter === filter ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'}`}>
            {filter.charAt(0).toUpperCase() + filter.slice(1)}
          </button>)}
      </div>

      {/* Transactions List */}
      <div className="space-y-2">
        {filteredTransactions.map(transaction => {
        const Icon = categoryIcons[transaction.type] || User;
        return <div key={transaction.id} className="bg-white rounded-xl p-4 border border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                  <Icon className="text-gray-600" size={20} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {transaction.name}
                  </p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
                  {transaction.amount > 0 ? '+' : '-'}₹
                  {Math.abs(transaction.amount).toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">{transaction.category}</p>
              </div>
            </div>;
      })}
      </div>
    </div>;
}