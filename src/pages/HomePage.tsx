import React from 'react';
import { BalanceCard } from '../components/BalanceCard';
import { QuickActions } from '../components/QuickActions';
import { RewardsCard } from '../components/RewardsCard';
import { TransactionList } from '../components/TransactionList';
interface HomePageProps {
  onOpenModal: (modal: string) => void;
}
export function HomePage({
  onOpenModal
}: HomePageProps) {
  return <div className="px-4 py-6 space-y-6">
      <BalanceCard onAddMoney={() => onOpenModal('addMoney')} />
      <QuickActions onActionClick={onOpenModal} />
      <RewardsCard />
      <TransactionList />
    </div>;
}