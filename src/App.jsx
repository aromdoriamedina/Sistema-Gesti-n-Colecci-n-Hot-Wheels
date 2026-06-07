import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Collection from './pages/Collection';
import Categories from './pages/Categories';
import vehicles from './data/vehicles';

function App() {
  const [loading, setLoading] = useState(true);
  const [owned, setOwned]     = useState([]);   
  const [favorites, setFavorites] = useState([]); 

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  const toggleOwned    = (id) => setOwned(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  const toggleFavorite = (id) => setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  if (loading) return <LoadingScreen />;

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/"            element={<Home vehicles={vehicles} owned={owned} />} />
        <Route path="/collection"  element={<Collection vehicles={vehicles} owned={owned} toggleOwned={toggleOwned} favorites={favorites} toggleFavorite={toggleFavorite} />} />
        <Route path="/categories"  element={<Categories vehicles={vehicles} owned={owned} />} />
      </Routes>
    </Router>
  );
}

function LoadingScreen() {
  return (
    <div style={{ background: '#0a0a1a', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Hot_Wheels_logo.svg/320px-Hot_Wheels_logo.svg.png" alt="Hot Wheels" style={{ width: 200, animation: 'pulse 1s infinite alternate' }} />
      <div className="spinner-border" style={{ color: '#e8001c', width: 50, height: 50 }} role="status" />
      <p style={{ color: '#ff6b00', fontWeight: 700, letterSpacing: 3, fontSize: '1.1rem' }}>CARGANDO COLECCIÓN...</p>
    </div>
  );
}

export default App;