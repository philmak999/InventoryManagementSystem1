import React, { useEffect, useRef, useState } from 'react';
import InventoryHeader from './components/InventoryHeader';
import AddItemForm from './components/AddItemForm';
import AddCategoryModal from './components/AddCategoryModal';
import EditCategoryModal from './components/EditCategoryModal';
import CategorySection from './components/CategorySection';
import SummaryStats from './components/SummaryStats';
import ChatWidget from './components/ChatWidget';

const API_URL = '/api';

export default function InventoryManagement() {
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [newItem, setNewItem] = useState({
    name: '',
    sku: '',
    quantity: '',
    minStock: '',
    price: '',
    category: 'office-supplies',
    orderType: null,
  });
  const [editForm, setEditForm] = useState({});
  const [draggedCategory, setDraggedCategory] = useState(null);
  const [categoryOrder, setCategoryOrder] = useState(['medications', 'food-orders', 'office-supplies']);
  const [showAddFormForCategory, setShowAddFormForCategory] = useState(null);
  const [categoryMetadata, setCategoryMetadata] = useState({
    medications: { name: 'Medications', icon: '💊' },
    'food-orders': { name: 'Food Orders', icon: '🍖' },
    'office-supplies': { name: 'Office Supplies', icon: '📎' },
  });
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);
  const [editCategoryName, setEditCategoryName] = useState('');
  const [editCategoryIcon, setEditCategoryIcon] = useState('');

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/inventory`);
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Error loading items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async () => {
    if (!newItem.name || !newItem.sku) {
      alert('Name and Item Code are required');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/inventory`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });
      const data = await response.json();
      setItems([...items, data]);
      setNewItem({
        name: '',
        sku: '',
        quantity: '',
        minStock: '',
        price: '',
        category: 'office-supplies',
        orderType: null,
      });
      setShowAddForm(false);
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const handleUpdateItem = async (id) => {
    try {
      const response = await fetch(`${API_URL}/inventory/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      const data = await response.json();
      setItems(items.map((item) => (item.id === id ? data : item)));
      setEditingId(null);
      setEditForm({});
    } catch (error) {
      console.error('Error updating item:', error);
    }
  };

  const handleDeleteItem = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
      await fetch(`${API_URL}/inventory/${id}`, { method: 'DELETE' });
      setItems(items.filter((item) => item.id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  const handleAdjustQuantity = async (id, amount, type) => {
    try {
      const response = await fetch(`${API_URL}/inventory/${id}/adjust`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, type }),
      });
      const data = await response.json();
      setItems(items.map((item) => (item.id === id ? data : item)));
    } catch (error) {
      console.error('Error adjusting quantity:', error);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditForm(item);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleDragStart = (e, category) => {
    setDraggedCategory(category);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, targetCategory) => {
    e.preventDefault();
    if (!draggedCategory || draggedCategory === targetCategory) {
      setDraggedCategory(null);
      return;
    }

    const draggedIndex = categoryOrder.indexOf(draggedCategory);
    const targetIndex = categoryOrder.indexOf(targetCategory);

    const newOrder = [...categoryOrder];
    newOrder.splice(draggedIndex, 1);
    newOrder.splice(targetIndex, 0, draggedCategory);

    setCategoryOrder(newOrder);
    setDraggedCategory(null);
  };

  const getCategoryLabel = (category) => {
    const metadata = categoryMetadata[category];
    if (metadata) {
      return `${metadata.icon} ${metadata.name}`;
    }
    return category
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getCategoryItems = (category) => {
    return items.filter((item) => item.category === category);
  };

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) {
      alert('Please enter a category name');
      return;
    }

    const formattedCategory = newCategoryName.toLowerCase().replace(/\s+/g, '-');

    if (categoryOrder.includes(formattedCategory)) {
      alert('This category already exists');
      return;
    }

    const newMetadata = { ...categoryMetadata };
    newMetadata[formattedCategory] = { name: newCategoryName, icon: '📦' };

    setCategoryMetadata(newMetadata);
    setCategoryOrder([...categoryOrder, formattedCategory]);
    setNewCategoryName('');
    setShowAddCategory(false);
  };

  const handleEditCategory = (category) => {
    const metadata = categoryMetadata[category];
    setEditingCategory(category);
    setEditCategoryName(metadata.name);
    setEditCategoryIcon(metadata.icon);
  };

  const handleSaveEditCategory = () => {
    if (!editCategoryName.trim() || !editCategoryIcon.trim()) {
      alert('Please enter a name and icon');
      return;
    }

    const newMetadata = { ...categoryMetadata };
    newMetadata[editingCategory] = { name: editCategoryName, icon: editCategoryIcon };

    setCategoryMetadata(newMetadata);
    setEditingCategory(null);
    setEditCategoryName('');
    setEditCategoryIcon('');
  };

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      text:
        "Hello! I'm your inventory assistant. I can help you manage stock, find low stock items, or answer questions about your inventory. How can I help?",
      sender: 'bot',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const handleChatSend = async () => {
    if (!chatInput.trim()) return;

    const userMessage = { id: Date.now(), text: chatInput, sender: 'user' };
    setChatMessages([...chatMessages, userMessage]);
    setChatInput('');
    setChatLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: chatInput,
          inventory: items,
        }),
      });
      const data = await response.json();
      console.log('Chat response:', data);
      const botMessage = { id: Date.now() + 1, text: data.response, sender: 'bot' };
      setChatMessages((prev) => [...prev, botMessage]);

      if (data.actionPerformed && data.updatedInventory) {
        console.log('Updating items with:', data.updatedInventory);
        setItems([...data.updatedInventory]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error. Please try again.',
        sender: 'bot',
      };
      setChatMessages((prev) => [...prev, errorMessage]);
    } finally {
      setChatLoading(false);
    }
  };

  const filteredItems = items.filter((item) => {
    const categoryMatch = filterCategory === 'all' || item.category === filterCategory;
    const statusMatch =
      filterStatus === 'all' ||
      (filterStatus === 'low-stock' && item.quantity <= item.minStock) ||
      (filterStatus === 'in-stock' && item.quantity > item.minStock);
    return categoryMatch && statusMatch;
  });

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
      <div className="max-w-7xl mx-auto">
        <InventoryHeader
          onToggleAddForm={() => setShowAddForm((prev) => !prev)}
          onOpenAddCategory={() => setShowAddCategory(true)}
        />

        {showAddForm && (
          <AddItemForm newItem={newItem} setNewItem={setNewItem} onAddItem={handleAddItem} />
        )}

        {showAddCategory && (
          <AddCategoryModal
            newCategoryName={newCategoryName}
            setNewCategoryName={setNewCategoryName}
            onAddCategory={handleAddCategory}
            onClose={() => {
              setShowAddCategory(false);
              setNewCategoryName('');
            }}
          />
        )}

        {editingCategory && (
          <EditCategoryModal
            editCategoryName={editCategoryName}
            editCategoryIcon={editCategoryIcon}
            setEditCategoryName={setEditCategoryName}
            setEditCategoryIcon={setEditCategoryIcon}
            onSave={handleSaveEditCategory}
            onCancel={() => {
              setEditingCategory(null);
              setEditCategoryName('');
              setEditCategoryIcon('');
            }}
          />
        )}

        <div className="space-y-6">
          {categoryOrder.map((category) => {
            const categoryItems = getCategoryItems(category);
            return (
              <CategorySection
                key={category}
                category={category}
                categoryItems={categoryItems}
                getCategoryLabel={getCategoryLabel}
                draggedCategory={draggedCategory}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onEditCategory={handleEditCategory}
                editingId={editingId}
                editForm={editForm}
                setEditForm={setEditForm}
                onUpdateItem={handleUpdateItem}
                onCancelEdit={cancelEdit}
                onStartEdit={startEdit}
                onAdjustQuantity={handleAdjustQuantity}
                onDeleteItem={handleDeleteItem}
              />
            );
          })}
        </div>

        <SummaryStats items={items} />

        <ChatWidget
          chatOpen={chatOpen}
          onOpen={() => setChatOpen(true)}
          onClose={() => setChatOpen(false)}
          chatMessages={chatMessages}
          chatLoading={chatLoading}
          chatInput={chatInput}
          setChatInput={setChatInput}
          onSend={handleChatSend}
          messagesContainerRef={messagesContainerRef}
        />
      </div>
    </div>
  );
}
