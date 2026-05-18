import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './Home';
import Shop from './Shop';
import AdminPortal from './AdminPortal';
import { useFetch } from './hooks/useFetch';
import './App.css'; // Ensure your styles are loaded

function App() {
  // Fetching data from the json-server coffee endpoint
  const { data: coffeeData, setData: setCoffeeData, loading } = useFetch('http://localhost:4000/coffee');

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '50px', color: '#e8e4db' }}>Loading Application...</div>;
  }

  return (
    <Router>
      {/* Navigation Header bar styling matches your layout mockup */}
      <nav className="navbar">
        <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Home
        </NavLink>
        <NavLink to="/shop" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Shop
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Admin Portal
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Adjusted prop key to 'coffee' to match the design file component exactly */}
        <Route path="/shop" element={<Shop coffee={coffeeData || []} />} />
        
        <Route path="/admin" element={<AdminPortal coffeeList={coffeeData || []} setCoffeeData={setCoffeeData} />} />
      </Routes>
    </Router>
  );
}

export default App;