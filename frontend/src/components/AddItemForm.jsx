import React from 'react';

export default function AddItemForm({ newItem, setNewItem, onAddItem }) {
  return (
    <div className="bg-slate-800 rounded-lg shadow-lg p-6 mb-6 border border-slate-700">
      <h2 className="text-xl font-semibold mb-4 text-white">Add New Item</h2>
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <input
          type="text"
          placeholder="Item Name"
          value={newItem.name}
          onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
          className="border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none placeholder-slate-400"
        />
        <input
          type="text"
          placeholder="Item Code"
          value={newItem.sku}
          onChange={(e) => setNewItem({ ...newItem, sku: e.target.value })}
          className="border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none placeholder-slate-400"
        />
        <input
          type="number"
          placeholder="Quantity"
          value={newItem.quantity}
          onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
          className="border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none placeholder-slate-400"
        />
        <input
          type="number"
          placeholder="Min Stock"
          value={newItem.minStock}
          onChange={(e) => setNewItem({ ...newItem, minStock: e.target.value })}
          className="border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none placeholder-slate-400"
        />
        <input
          type="number"
          step="0.01"
          placeholder="Price"
          value={newItem.price}
          onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
          className="border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none placeholder-slate-400"
        />
        <select
          value={newItem.category}
          onChange={(e) =>
            setNewItem({
              ...newItem,
              category: e.target.value,
              orderType: e.target.value === 'food-orders' ? 'online' : null,
            })
          }
          className="border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="office-supplies">Office Supplies</option>
          <option value="medications">Medications</option>
          <option value="food-orders">Food Orders</option>
        </select>
        {newItem.category === 'food-orders' && (
          <select
            value={newItem.orderType || 'online'}
            onChange={(e) => setNewItem({ ...newItem, orderType: e.target.value })}
            className="border border-slate-600 bg-slate-700 text-white rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none md:col-span-6"
          >
            <option value="online">Online (MyVetStore)</option>
            <option value="in-person">In-Person/Phone</option>
          </select>
        )}
        <button
          onClick={onAddItem}
          className="md:col-span-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Add Item
        </button>
      </div>
    </div>
  );
}
