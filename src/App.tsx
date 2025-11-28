import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { TransactionsPage } from './pages/TransactionsPage';
import { RewardsPage } from './pages/RewardsPage';
import { ProfilePage } from './pages/ProfilePage';
import { BottomNav } from './components/BottomNav';
import { SendMoneyModal } from './components/modals/SendMoneyModal';
import { RequestMoneyModal } from './components/modals/RequestMoneyModal';
import { SplitBillModal } from './components/modals/SplitBillModal';
import { RechargeModal } from './components/modals/RechargeModal';
import { BNPLModal } from './components/modals/BNPLModal';
import { ScanQRModal } from './components/modals/ScanQRModal';
import { AddMoneyModal } from './components/modals/AddMoneyModal';
export function App() {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  return <BrowserRouter>
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="max-w-md mx-auto">
          <Routes>
            <Route path="/" element={<HomePage onOpenModal={setActiveModal} />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/rewards" element={<RewardsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <BottomNav />
        </div>

        {/* Modals */}
        {activeModal === 'send' && <SendMoneyModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'request' && <RequestMoneyModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'split' && <SplitBillModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'recharge' && <RechargeModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'bnpl' && <BNPLModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'scan' && <ScanQRModal onClose={() => setActiveModal(null)} />}
        {activeModal === 'addMoney' && <AddMoneyModal onClose={() => setActiveModal(null)} />}
      </div>
    </BrowserRouter>;
}