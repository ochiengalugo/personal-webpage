import React, { useState, useRef } from 'react';

export default function AdminPortal({ coffeeList, setCoffeeData }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [origin, setOrigin] = useState('');
  const [price, setPrice] = useState('');
  
  const [editId, setEditId] = useState('');
  const [patchPrice, setPatchPrice] = useState('');

  
  const nameInputRef = useRef(null);

  
  const handleCreateProduct = async (e) => {
    e.preventDefault();
    const newCoffee = { name, description, origin, price: parseFloat(price) };

    try {
      const response = await fetch('http://localhost:4000/coffee', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCoffee)
      });
      const savedCoffee = await response.json();
      setCoffeeData([...coffeeList, savedCoffee]);
      
      
      setName(''); setDescription(''); setOrigin(''); setPrice('');
      nameInputRef.current.focus();
    } catch (err) {
      console.error("Error creating item: ", err);
    }
  };

  
  const handlePatchProduct = async (e) => {
    e.preventDefault();
    if (!editId) return;

    try {
      const response = await fetch(`http://localhost:4000/coffee/${editId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price: parseFloat(patchPrice) })
      });
      const updatedItem = await response.json();
      
      setCoffeeData(coffeeList.map(item => item.id === editId ? updatedItem : item));
      setEditId(''); setPatchPrice('');
    } catch (err) {
      console.error("Error patching item price: ", err);
    }
  };
  
const handleDeleteProduct = async (e) => {
  e.preventDefault();
  if (!editId) return alert("Please select a target coffee to delete.");

  try {
    const response = await fetch(`http://localhost:4000/coffee/${editId}`, {
      method: 'DELETE',
    });

    if (response.ok) {
      
      const updatedList = coffeeList.filter(item => item.id !== editId);
      setCoffeeData(updatedList);
      
      
      setEditId('');
      alert("Coffee item successfully removed from database!");
    }
  } catch (err) {
    console.error("Error deleting item: ", err);
  }
};

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
            {/* POST */}
      <div className="form-container">
        <h2>Add New Coffee Flavor</h2>
        <form onSubmit={handleCreateProduct}>
          <div className="form-group">
            <label>Coffee Name</label>
            <input ref={nameInputRef} type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Origin</label>
            <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Price ($)</label>
            <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
          </div>
          <button type="submit">Submit Item</button>
        </form>
      </div>

      
      <div className="form-container">
        <h2>Update Price Administration</h2>
        <form onSubmit={handlePatchProduct}>
          <div className="form-group">
            <label>Select Target Coffee</label>
            <select value={editId} onChange={(e) => setEditId(e.target.value)} required>
              <option value="">-- Choose Item --</option>
              {coffeeList.map(item => (
                <option key={item.id} value={item.id}>{item.name} - ${item.price}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Adjusted Price ($)</label>
            <input type="number" step="0.01" value={patchPrice} onChange={(e) => setPatchPrice(e.target.value)} required />
          </div>
          <button type="submit">Update Price</button>
          <div className="form-actions">
  <button 
    type="button" 
    onClick={handleDeleteProduct} 
    style={{ backgroundColor: '#a63a3a', color: 'white', marginLeft: '10px' }}
  >
    Delete
  </button>
</div>
        </form>
      </div>
      
    </div>
  );
}