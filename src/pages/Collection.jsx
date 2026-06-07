import React, { useState } from 'react';
import VehicleCard from '../components/VehicleCard';

export default function Collection({ vehicles, owned, toggleOwned, favorites, toggleFavorite }) {
  const [search, setSearch]     = useState('');
  const [filter, setFilter]     = useState('todos'); // todos | owned | missing | favorites

  const filtered = vehicles.filter(v => {
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase());
    if (filter === 'owned')     return matchSearch && owned.includes(v.id);
    if (filter === 'missing')   return matchSearch && !owned.includes(v.id);
    if (filter === 'favorites') return matchSearch && favorites.includes(v.id);
    return matchSearch;
  });

  return (
    <div className="container py-4">
      <h1 className="hw-section-title mb-4"><i className="fa-solid fa-list me-2"></i>Mi Colección</h1>

      {/* Búsqueda */}
      <div className="input-group mb-3 hw-search">
        <span className="input-group-text"><i className="fa-solid fa-magnifying-glass"></i></span>
        <input type="text" className="form-control" placeholder="Buscar vehículo..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Filtros */}
      <div className="d-flex flex-wrap gap-2 mb-4">
        {[['todos','Todos','fa-border-all'],['owned','Obtenidos','fa-check'],['missing','Faltantes','fa-xmark'],['favorites','Favoritos','fa-heart']].map(([val,label,icon]) => (
          <button key={val} className={`btn hw-filter-btn ${filter === val ? 'active' : ''}`} onClick={() => setFilter(val)}>
            <i className={`fa-solid ${icon} me-1`}></i>{label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="row g-4">
        {filtered.length === 0 && <p style={{ color: '#aaa' }}>No se encontraron vehículos.</p>}
        {filtered.map(v => (
          <div key={v.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <VehicleCard vehicle={v} isOwned={owned.includes(v.id)} isFavorite={favorites.includes(v.id)} onToggleOwned={toggleOwned} onToggleFavorite={toggleFavorite} />
          </div>
        ))}
      </div>
    </div>
  );
}