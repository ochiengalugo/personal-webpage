import React, { useState } from 'react';

export default function Shop({ coffee = [] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrigin, setSelectedOrigin] = useState('');

  
  const uniqueOrigins = [...new Set(coffee.map(item => item.origin))];

  
  const filteredCoffee = coffee.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesOrigin = selectedOrigin === '' || item.origin === selectedOrigin;
    return matchesSearch && matchesOrigin;
  });

  return (
    <div className="shop-page-container">
      <div className="shop-layout">
        
        
        <aside className="shop-sidebar">
          
          <input 
            type="text" 
            className="sidebar-search"
            placeholder="Search" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          
          <div className="filter-list">
            <label className="filter-item">
              <input 
                type="radio" 
                name="origin" 
                value="" 
                checked={selectedOrigin === ''} 
                onChange={(e) => setSelectedOrigin(e.target.value)} 
                className="custom-radio"
              />
              <span className="location-text">All Locations</span>
            </label>

            {uniqueOrigins.map((origin, index) => (
              <label key={index} className="filter-item">
                <input 
                  type="radio" 
                  name="origin" 
                  value={origin} 
                  checked={selectedOrigin === origin} 
                  onChange={(e) => setSelectedOrigin(e.target.value)} 
                  className="custom-radio"
                />
                <span className="location-text">{origin}</span>
              </label>
            ))}
          </div>
        </aside>

        
        <main className="cards-grid">
          {filteredCoffee.map((item) => (
            <div key={item.id} className="coffee-mock-card">
              <h2 className="card-title">{item.name}</h2>
              <p className="card-description">{item.description}</p>
              <p className="card-origin">{item.origin}</p>
              <p className="card-price">$ {Number(item.price).toFixed(2)}</p>
            </div>
          ))}
        </main>

      </div>
    </div>
  );
}