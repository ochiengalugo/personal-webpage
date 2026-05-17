import React, { useState } from 'react';

export default function Shop({ coffeeList }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState('');

  const uniqueOrigins = [...new Set(coffeeList.map(item => item.origin))];

  const filteredCoffee = coffeeList.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOrigin = selectedOrigin === '' || item.origin === selectedOrigin;
    return matchesSearch && matchesOrigin;
  });

  return (
    <div className="shop-container">
      <div className="sidebar">
        <h3>Search & Filter</h3>
        <input 
          type="text" 
          placeholder="Search coffee..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        <h4>Origin Location</h4>
        <select value={selectedOrigin} onChange={(e) => setSelectedOrigin(e.target.value)}>
          <option value="">All Locations</option>
          {uniqueOrigins.map((origin, index) => (
            <option key={index} value={origin}>{origin}</option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredCoffee.map(item => (
          <div key={item.id} className="coffee-card">
            <h3>{item.name}</h3>
            <p><em>{item.description}</em></p>
            <p><strong>Origin:</strong> {item.origin}</p>
            <p><strong>Price:</strong> ${Number(item.price).toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}