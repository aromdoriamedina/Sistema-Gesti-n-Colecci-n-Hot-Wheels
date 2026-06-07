import React from 'react';

export default function VehicleCard({ vehicle, isOwned, isFavorite, onToggleOwned, onToggleFavorite }) {
  return (
    <div className={`hw-card ${isOwned ? 'hw-card--owned' : ''}`}>
      <div className="hw-card__img-wrap">
        <img src={vehicle.image} alt={vehicle.name} className="hw-card__img" />
        <span className={`hw-badge ${isOwned ? 'hw-badge--owned' : 'hw-badge--missing'}`}>
          {isOwned ? <><i className="fa-solid fa-check me-1"></i>Obtenido</> : <><i className="fa-solid fa-xmark me-1"></i>Faltante</>}
        </span>
        {onToggleFavorite && (
          <button className="hw-fav-btn" onClick={() => onToggleFavorite(vehicle.id)}>
            <i className={`fa-${isFavorite ? 'solid' : 'regular'} fa-heart`} style={{ color: isFavorite ? '#e8001c' : '#ccc' }}></i>
          </button>
        )}
      </div>
      <div className="hw-card__body">
        <h6 className="hw-card__name">{vehicle.name}</h6>
        <div className="d-flex justify-content-between align-items-center">
          <span className="hw-card__cat"><i className="fa-solid fa-tag me-1"></i>{vehicle.category}</span>
          <span className="hw-card__year"><i className="fa-regular fa-calendar me-1"></i>{vehicle.year}</span>
        </div>
        {onToggleOwned && (
          <button className={`btn btn-sm w-100 mt-2 hw-toggle-btn ${isOwned ? 'hw-toggle-btn--remove' : 'hw-toggle-btn--add'}`} onClick={() => onToggleOwned(vehicle.id)}>
            {isOwned ? <><i className="fa-solid fa-minus me-1"></i>Quitar</> : <><i className="fa-solid fa-plus me-1"></i>Agregar</>}
          </button>
        )}
      </div>
    </div>
  );
}