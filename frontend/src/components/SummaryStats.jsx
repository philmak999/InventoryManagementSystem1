import React from 'react';
import StatsCard from '../modular-components/StatsCard';

export default function SummaryStats({ items }) {
  const totalItems = items.length;
  const lowStockCount = items.filter((item) => item.quantity <= item.minStock).length;
  const totalValue = items
    .reduce((sum, item) => sum + item.quantity * item.price, 0)
    .toFixed(2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <StatsCard title="Total Items" value={totalItems} valueClassName="text-blue-400" />
      <StatsCard title="Low Stock Items" value={lowStockCount} valueClassName="text-red-400" />
      <StatsCard title="Total Inventory Value" value={`$${totalValue}`} valueClassName="text-green-400" />
    </div>
  );
}
