import React, { useState } from 'react';
import { categories } from '../data/vehicles';
import VehicleCard from '../components/VehicleCard';

const ICONS = { 'Deportivos':'fa-gauge-high', 'Muscle Cars':'fa-bolt', 'Clásicos':'fa-clock-rotate-left', 'Todoterreno':'fa-mountain-sun', 'Competición':'fa-flag-checkered' };

export default function Categories({ vehicles, owned }) {
  const [selected, setSelected] = useState(null);

  const catVehicles = selected ? vehicles.filter(v => v.category === selected) : [];
  const catOwned    = catVehicles.filter(v => owned.includes(v.id)).length;
  const catMissing  = catVehicles.length - catOwned;
  const pct         = catVehicles.length ? Math.round((catOwned / catVehicles.length) * 100) : 0;

  return (
    <div className="container py-4">
      <h1 className="hw-section-title mb-4"><i className="fa-solid fa-tags me-2"></i>Categorías</h1>
      <div className="row g-3 mb-4">
        {categories.map(cat => (
          <div key={cat} className="col-6 col-md-4 col-lg-2">
            <button className={`hw-cat-btn w-100 ${selected === cat ? 'active' : ''}`} onClick={() => setSelected(cat)}>
              <i className={`fa-solid ${ICONS[cat]} mb-2`} style={{ fontSize: '1.6rem' }}></i>
              <div>{cat}</div>
            </button>
          </div>
        ))}
      </div>

      {selected && (
        <>
          <div className="row g-3 mb-3">
            {[['fa-car','Vehículos',catVehicles.length,'#ff6b00'],['fa-check','Obtenidos',catOwned,'#28a745'],['fa-xmark','Faltantes',catMissing,'#e8001c']].map(([icon,label,val,color]) => (
              <div key={label} className="col-4">
                <div className="hw-stat-card text-center">
                  <i className={`fa-solid ${icon}`} style={{ color, fontSize: '1.4rem' }}></i>
                  <div className="hw-stat-value">{val}</div>
                  <div className="hw-stat-label">{label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Barra de progreso */}
          <div className="hw-progress-wrap mb-4">
            <div className="d-flex justify-content-between mb-1">
              <span style={{ color: '#ff6b00', fontWeight: 700 }}>{selected} — Progreso</span>
              <span style={{ color: '#fff' }}>{pct}%</span>
            </div>
            <div className="progress" style={{ height: 14, borderRadius: 10 }}>
              <div className="progress-bar hw-progress-bar" style={{ width: `${pct}%`, transition: 'width .5s' }} />
            </div>
          </div>

          <div className="row g-4">
            {catVehicles.map(v => (
              <div key={v.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <VehicleCard vehicle={v} isOwned={owned.includes(v.id)} />
              </div>
            ))}
          </div>
        </>
      )}
      {!selected && <p style={{ color: '#888' }}>Selecciona una categoría para ver sus vehículos.</p>}
    </div>
  );
}