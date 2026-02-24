import React from 'react';

export default function EditCategoryModal({
  editCategoryName,
  editCategoryIcon,
  setEditCategoryName,
  setEditCategoryIcon,
  onSave,
  onCancel,
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
      <div className="bg-slate-800 rounded-lg shadow-2xl p-6 border border-slate-700 w-96">
        <h2 className="text-2xl font-bold text-white mb-4">Edit Category</h2>
        <div className="mb-4">
          <label className="block text-white text-sm font-medium mb-2">Category Name</label>
          <input
            type="text"
            placeholder="Category name"
            value={editCategoryName}
            onChange={(e) => setEditCategoryName(e.target.value)}
            className="w-full border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none placeholder-slate-400"
          />
        </div>
        <div className="mb-4">
          <label className="block text-white text-sm font-medium mb-2">Icon (emoji or text)</label>
          <input
            type="text"
            placeholder="e.g., icon"
            value={editCategoryIcon}
            onChange={(e) => setEditCategoryIcon(e.target.value)}
            maxLength="2"
            className="w-full border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 outline-none placeholder-slate-400 text-center text-lg"
          />
        </div>
        <div className="flex gap-3">
          <button
            onClick={onSave}
            className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition font-medium"
          >
            Save Changes
          </button>
          <button
            onClick={onCancel}
            className="flex-1 bg-slate-600 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
