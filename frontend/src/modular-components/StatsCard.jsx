import React from 'react';

export default function StatsCard({ title, value, valueClassName }) {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
      <h3 className="text-sm font-medium text-slate-400 mb-2">{title}</h3>
      <p className={`text-3xl font-bold ${valueClassName}`}>{value}</p>
    </div>
  );
}
