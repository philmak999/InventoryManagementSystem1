const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

// In-memory inventory storage
let inventory = [
  { id: 1, name: 'Widget A', sku: 'WDG-001', quantity: 100, minStock: 20, price: 15.99, category: 'office-supplies', orderType: null },
  { id: 2, name: 'Widget B', sku: 'WDG-002', quantity: 50, minStock: 10, price: 24.99, category: 'office-supplies', orderType: null },
  { id: 3, name: 'Gadget Pro', sku: 'GDG-001', quantity: 75, minStock: 15, price: 89.99, category: 'medications', orderType: null }
];

let transactions = [];

// Routes
// Get all items
app.get('/api/inventory', (req, res) => {
  res.json(inventory);
});

// Get single item
app.get('/api/inventory/:id', (req, res) => {
  const item = inventory.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
});

// Add item
app.post('/api/inventory', (req, res) => {
  const { name, sku, quantity, minStock, price, category, orderType } = req.body;
  
  if (!name || !sku) {
    return res.status(400).json({ message: 'Name and Item Code are required' });
  }

  const newItem = {
    id: Date.now(),
    name,
    sku,
    quantity: parseInt(quantity) || 0,
    minStock: parseInt(minStock) || 0,
    price: parseFloat(price) || 0,
    category: category || 'office-supplies',
    orderType: orderType || null
  };

  inventory.push(newItem);
  res.status(201).json(newItem);
});

// Update item
app.put('/api/inventory/:id', (req, res) => {
  const item = inventory.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ message: 'Item not found' });

  Object.assign(item, req.body);
  res.json(item);
});

// Delete item
app.delete('/api/inventory/:id', (req, res) => {
  const index = inventory.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Item not found' });

  const deletedItem = inventory.splice(index, 1);
  res.json(deletedItem[0]);
});

// Adjust quantity
app.post('/api/inventory/:id/adjust', (req, res) => {
  const { amount, type } = req.body;
  const item = inventory.find(i => i.id === parseInt(req.params.id));
  
  if (!item) return res.status(404).json({ message: 'Item not found' });

  item.quantity = Math.max(0, item.quantity + parseInt(amount));
  
  transactions.push({
    id: Date.now(),
    itemId: parseInt(req.params.id),
    type,
    amount: parseInt(amount),
    timestamp: new Date().toISOString()
  });

  res.json(item);
});

// Get transactions
app.get('/api/transactions', (req, res) => {
  res.json(transactions);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Chatbot endpoint
app.post('/api/chat', (req, res) => {
  const { message, inventory: inventoryData } = req.body;

  // Parse user message for common queries
  const lowerMessage = message.toLowerCase();
  
  let response = '';
  let actionPerformed = false;

  // Check for ADD commands
  if (lowerMessage.includes('add') && (lowerMessage.includes('item') || lowerMessage.includes('medication') || lowerMessage.includes('food') || lowerMessage.includes('supplies'))) {
    // Extract category
    let category = 'office-supplies';
    if (lowerMessage.includes('medication')) category = 'medications';
    else if (lowerMessage.includes('food')) category = 'food-orders';
    else if (lowerMessage.includes('office') || lowerMessage.includes('supplies')) category = 'office-supplies';

    // Extract item name (text in quotes)
    const nameMatch = message.match(/"([^"]+)"/);
    const name = nameMatch ? nameMatch[1] : null;

    // Extract quantity
    const quantityMatch = message.match(/quantity\s+(\d+)/i) || message.match(/qty\s+(\d+)/i) || message.match(/(\d+)\s+(?:units?|items?)/i);
    const quantity = quantityMatch ? quantityMatch[1] : '0';

    // Extract price
    const priceMatch = message.match(/\$?([\d.]+)/);
    const price = priceMatch ? priceMatch[1] : '0';

    // Generate SKU
    const sku = `${category.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-4)}`;

    if (!name) {
      response = 'I need the item name in quotes. Example: Add a new item under medications "Gabapentin 100 mg/mL" with quantity 5 and price $30';
    } else {
      // Add item to inventory
      const newItem = {
        id: Date.now(),
        name: name,
        sku: sku,
        quantity: parseInt(quantity),
        minStock: 0,
        price: parseFloat(price),
        category: category,
        orderType: category === 'food-orders' ? 'online' : null
      };
      
      inventory.push(newItem);
      response = `✅ Successfully added "${name}" to ${category === 'medications' ? '💊 Medications' : category === 'food-orders' ? '🍖 Food Orders' : '📎 Office Supplies'}!\n• Item Code: ${sku}\n• Quantity: ${quantity}\n• Price: $${price}`;
      actionPerformed = true;
    }
  }
  // Check for REMOVE/DELETE commands
  else if ((lowerMessage.includes('remove') || lowerMessage.includes('delete')) && lowerMessage.includes('item')) {
    // Extract item name (text in quotes or after "remove")
    const nameMatch = message.match(/"([^"]+)"/) || message.match(/(?:remove|delete)\s+(?:the\s+)?(?:item\s+)?(.+?)(?:\s+from|\s+$|\.)/i);
    const itemNameToRemove = nameMatch ? nameMatch[1] : null;

    if (!itemNameToRemove) {
      response = 'Please specify which item to remove. Example: Remove the item "Gabapentin"';
    } else {
      const itemIndex = inventory.findIndex(item => 
        item.name.toLowerCase().includes(itemNameToRemove.toLowerCase()) ||
        item.sku.toLowerCase().includes(itemNameToRemove.toLowerCase())
      );

      if (itemIndex === -1) {
        response = `I couldn't find an item matching "${itemNameToRemove}". Could you be more specific?`;
      } else {
        const removedItem = inventory.splice(itemIndex, 1)[0];
        response = `✅ Successfully removed "${removedItem.name}" (${removedItem.sku}) from inventory.`;
        actionPerformed = true;
      }
    }
  }
  // Check for low stock items
  else if (lowerMessage.includes('low stock') || lowerMessage.includes('reorder')) {
    const lowStockItems = inventoryData.filter(item => item.quantity <= item.minStock);
    if (lowStockItems.length === 0) {
      response = 'Great news! All items are well-stocked. No reorders needed at the moment.';
    } else {
      response = `You have ${lowStockItems.length} item(s) that need reordering:\n${lowStockItems.map(item => `• ${item.name} (${item.sku}): ${item.quantity} units (min: ${item.minStock})`).join('\n')}`;
    }
  }
  // Check for total value
  else if (lowerMessage.includes('total value') || lowerMessage.includes('inventory value')) {
    const totalValue = inventoryData.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    response = `Your total inventory value is $${totalValue.toFixed(2)}.`;
  }
  // Check for specific item
  else if (lowerMessage.includes('how many') || lowerMessage.includes('quantity') || lowerMessage.includes('stock of')) {
    const itemName = message.replace(/how many|quantity|stock of|do (you|we) have/gi, '').trim();
    const foundItem = inventoryData.find(item => 
      item.name.toLowerCase().includes(itemName.toLowerCase()) || 
      item.sku.toLowerCase().includes(itemName.toLowerCase())
    );
    if (foundItem) {
      const categoryEmoji = foundItem.category === 'medications' ? '💊' : foundItem.category === 'food-orders' ? '🍖' : '📎';
      response = `${categoryEmoji} ${foundItem.name} (${foundItem.sku}): ${foundItem.quantity} units in stock. Min stock level: ${foundItem.minStock}.`;
    } else {
      response = `I couldn't find an item matching "${itemName}". Could you provide more details?`;
    }
  }
  // Check for total items
  else if (lowerMessage.includes('total items') || lowerMessage.includes('how many items')) {
    response = `You have ${inventoryData.length} items in your inventory.`;
  }
  // Help/general questions
  else if (lowerMessage.includes('help') || lowerMessage.includes('what can')) {
    response = `I can help you with:\n\n📋 **Queries:**\n• "How many [item] do we have?"\n• "Show low stock items"\n• "What's my total inventory value?"\n\n➕ **Add Items:**\n• "Add a new item under medications 'Gabapentin 100 mg/mL' with quantity 5 and price $30"\n• "Add 'office supplies' item 'pens' qty 50 for $0.50"\n\n➖ **Remove Items:**\n• "Remove the item 'Gabapentin'"\n• "Delete 'pens' from inventory"\n\nWhat would you like to do?`;
  }
  // Default response
  else {
    response = `I understand. I can help you:\n• Add items (Example: Add a medication "Aspirin" qty 20 at $5)\n• Remove items\n• Check stock levels\n• View low stock alerts\n\nWhat would you like?`;
  }

  res.json({ response, actionPerformed, updatedInventory: inventory });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
