import React from 'react';
import { Plus, Minus, Edit2, Trash2, Save, X, AlertCircle } from 'lucide-react';

export default function CategorySection({
  category,
  categoryItems,
  getCategoryLabel,
  draggedCategory,
  onDragStart,
  onDragOver,
  onDrop,
  onEditCategory,
  editingId,
  editForm,
  setEditForm,
  onUpdateItem,
  onCancelEdit,
  onStartEdit,
  onAdjustQuantity,
  onDeleteItem,
}) {
  return (
    <div
      key={category}
      draggable
      onDragStart={(e) => onDragStart(e, category)}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, category)}
      className={`bg-slate-800 rounded-lg shadow-lg overflow-hidden border-2 transition ${
        draggedCategory === category
          ? 'border-yellow-500 opacity-75'
          : 'border-slate-700 hover:border-slate-600'
      }`}
    >
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 cursor-move hover:from-blue-700 hover:to-blue-800 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">{getCategoryLabel(category)}</h2>
          <p className="text-blue-100 text-sm">({categoryItems.length} items) - Drag to reorder categories</p>
        </div>
        <button
          onClick={() => onEditCategory(category)}
          className="bg-slate-700 hover:bg-slate-800 text-white px-3 py-2 rounded-lg transition flex items-center gap-2"
        >
          <Edit2 className="w-4 h-4" />
          Edit
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-700 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Item Name</th>
              <th className="px-6 py-3 text-left">Item Code</th>
              <th className="px-6 py-3 text-center">Quantity</th>
              <th className="px-6 py-3 text-center">Min Stock</th>
              <th className="px-6 py-3 text-right">Price</th>
              <th className="px-6 py-3 text-center">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {categoryItems.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-8 text-center text-slate-400">
                  No items in this category
                </td>
              </tr>
            ) : (
              categoryItems.map((item) => {
                return (
                  <tr key={item.id} className="hover:bg-slate-700 transition">
                    {editingId === item.id ? (
                      <>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="border border-slate-600 bg-slate-700 text-white rounded px-2 py-1 w-full"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="text"
                            value={editForm.sku}
                            onChange={(e) => setEditForm({ ...editForm, sku: e.target.value })}
                            className="border border-slate-600 bg-slate-700 text-white rounded px-2 py-1 w-full"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="number"
                            value={editForm.quantity}
                            onChange={(e) =>
                              setEditForm({ ...editForm, quantity: parseInt(e.target.value, 10) })
                            }
                            className="border border-slate-600 bg-slate-700 text-white rounded px-2 py-1 w-full text-center"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="number"
                            value={editForm.minStock}
                            onChange={(e) =>
                              setEditForm({ ...editForm, minStock: parseInt(e.target.value, 10) })
                            }
                            className="border border-slate-600 bg-slate-700 text-white rounded px-2 py-1 w-full text-center"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="number"
                            step="0.01"
                            value={editForm.price}
                            onChange={(e) =>
                              setEditForm({ ...editForm, price: parseFloat(e.target.value) })
                            }
                            className="border border-slate-600 bg-slate-700 text-white rounded px-2 py-1 w-full text-right"
                          />
                        </td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => onUpdateItem(item.id)}
                            className="text-green-400 hover:text-green-300 mr-2"
                          >
                            <Save className="w-5 h-5 inline" />
                          </button>
                          <button onClick={onCancelEdit} className="text-red-400 hover:text-red-300">
                            <X className="w-5 h-5 inline" />
                          </button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="px-6 py-4 font-medium text-white">{item.name}</td>
                        <td className="px-6 py-4 text-slate-300">{item.sku}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => onAdjustQuantity(item.id, -1, 'remove')}
                              className="bg-red-500 text-white p-1 rounded hover:bg-red-600 transition"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-semibold text-lg min-w-[3rem] text-center text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onAdjustQuantity(item.id, 1, 'add')}
                              className="bg-green-500 text-white p-1 rounded hover:bg-green-600 transition"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center text-slate-300">{item.minStock}</td>
                        <td className="px-6 py-4 text-right font-medium text-white">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {item.quantity <= item.minStock ? (
                            <div className="flex items-center justify-center gap-2">
                              <span className="inline-flex items-center gap-1 bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                                <AlertCircle className="w-4 h-4" />
                                Low Stock
                              </span>
                              <a
                                href={`https://www.google.com/search?q=${encodeURIComponent(
                                  `${item.name} ${item.sku}`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-blue-600 text-white px-2 py-1 rounded text-sm hover:bg-blue-700 transition"
                              >
                                Buy More
                              </a>
                            </div>
                          ) : (
                            <span className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                              In Stock
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => onStartEdit(item)}
                              className="text-blue-400 hover:text-blue-300 transition"
                            >
                              <Edit2 className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => onDeleteItem(item.id)}
                              className="text-red-400 hover:text-red-300 transition"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
