import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../data/vehicles';

export default function Home({ vehicles, owned }) {
  const missing = vehicles.length - owned.length;
  return (
    <div>
      {/* Banner */}
      <div className="hw-banner">
        <div className="hw-banner__overlay">
          <h1 className="hw-banner__title"><i className="fa-solid fa-fire me-2"></i>HW Collection</h1>
          <p className="hw-banner__sub">Gestiona tu colección de Hot Wheels</p>
          <Link to="/collection" className="btn hw-btn-primary"><i className="fa-solid fa-rocket me-2"></i>Ver Colección</Link>
        </div>
      </div>

      {/* Stats */}
      <div className="container py-5">
        <h2 className="hw-section-title text-center mb-4">Resumen de Colección</h2>
        <div className="row g-4 justify-content-center">
          {[
            { icon: 'fa-car', label: 'Total', value: vehicles.length, color: '#ff6b00' },
            { icon: 'fa-check-circle', label: 'Obtenidos', value: owned.length, color: '#28a745' },
            { icon: 'fa-circle-xmark', label: 'Faltantes', value: missing, color: '#e8001c' },
            { icon: 'fa-tags', label: 'Categorías', value: categories.length, color: '#0d6efd' },
          ].map(s => (
            <div key={s.label} className="col-6 col-md-3">
              <div className="hw-stat-card text-center">
                <i className={`fa-solid ${s.icon} hw-stat-icon`} style={{ color: s.color }}></i>
                <div className="hw-stat-value">{s.value}</div>
                <div className="hw-stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Progress general */}
        <div className="hw-progress-wrap mt-5">
          <div className="d-flex justify-content-between mb-1">
            <span style={{ color: '#ff6b00', fontWeight: 700 }}>Progreso general</span>
            <span style={{ color: '#fff' }}>{vehicles.length ? Math.round((owned.length / vehicles.length) * 100) : 0}%</span>
          </div>
          <div className="progress" style={{ height: 12, borderRadius: 10 }}>
            <div className="progress-bar hw-progress-bar" style={{ width: `${vehicles.length ? (owned.length / vehicles.length) * 100 : 0}%` }} />
          </div>
        </div>

        {/* Categorías */}
        <h2 className="hw-section-title text-center mt-5 mb-4">Categorías</h2>
        <div className="row g-3 justify-content-center">
          {categories.map(cat => (
            <div key={cat} className="col-6 col-md-4 col-lg-2">
              <Link to="/categories" className="hw-cat-chip">
                <i className="fa-solid fa-flag-checkered me-2"></i>{cat}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}