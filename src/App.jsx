import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './Home';
import Shop from './Shop';
import AdminPortal from './AdminPortal';
import { useFetch } from './hooks/useFetch';

function App() {
  const { data: coffeeData, setData: setCoffeeData, loading } = useFetch('http://localhost:4000/coffee');

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Loading Application...</div>;

  return (
    <Router>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/shop">Shop</NavLink>
        <NavLink to="/admin">Admin Portal</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop coffeeList={coffeeData || []} />} />
        <Route path="/admin" element={<AdminPortal coffeeList={coffeeData || []} setCoffeeData={setCoffeeData} />} />
      </Routes>
    </Router>
  );
}

export default App;