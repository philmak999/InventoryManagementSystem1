import React from 'react';

export default function AddCategoryModal({
  newCategoryName,
  setNewCategoryName,
  onAddCategory,
  onClose,
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
      <div className="bg-slate-800 rounded-lg shadow-2xl p-6 border border-slate-700 w-96">
        <h2 className="text-2xl font-bold text-white mb-4">Create New Category</h2>
        <input
          type="text"
          placeholder="Category name (e.g., Vaccines, Supplies)"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && onAddCategory()}
          className="w-full border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 mb-4 focus:ring-2 focus:ring-purple-500 outline-none placeholder-slate-400"
          autoFocus
        />
        <div className="flex gap-3">
          <button
            onClick={onAddCategory}
            className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition font-medium"
          >
            Create Category
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-slate-600 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
