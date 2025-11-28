import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Smartphone } from 'lucide-react';
const transactions = [{
  id: 1,
  name: 'Priya Sharma',
  date: 'Today',
  amount: -500,
  type: 'person'
}, {
  id: 2,
  name: 'Rahul Verma',
  date: 'Yesterday',
  amount: 1200,
  type: 'person'
}, {
  id: 3,
  name: 'Airtel Mobile',
  date: '26 Nov',
  amount: -299,
  type: 'service'
}];
export function TransactionList() {
  const navigate = useNavigate();
  return <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-900">Recent Transactions</h2>
        <button onClick={() => navigate('/transactions')} className="text-sm font-medium text-blue-600 hover:text-blue-700">
          View All
        </button>
      </div>
      <div className="space-y-2">
        {transactions.map(transaction => <div key={transaction.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                {transaction.type === 'person' ? <User className="text-gray-600" size={20} /> : <Smartphone className="text-gray-600" size={20} />}
              </div>
              <div>
                <p className="font-medium text-gray-900">{transaction.name}</p>
                <p className="text-sm text-gray-500">{transaction.date}</p>
              </div>
            </div>
            <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
              {transaction.amount > 0 ? '+' : '-'}₹
              {Math.abs(transaction.amount).toLocaleString()}
            </p>
          </div>)}
      </div>
    </div>;
}