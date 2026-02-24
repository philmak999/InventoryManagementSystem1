import React from 'react';
import { Package, Plus } from 'lucide-react';

export default function InventoryHeader({ onToggleAddForm, onOpenAddCategory }) {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 mb-6 border border-slate-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Package className="w-8 h-8 text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Inventory Management</h1>
        </div>
        <div className="flex gap-2">
          <button
            onClick={onToggleAddForm}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-5 h-5" />
            Add Item
          </button>
          <button
            onClick={onOpenAddCategory}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            <Plus className="w-5 h-5" />
            Add Category
          </button>
        </div>
      </div>
    </div>
  );
}
