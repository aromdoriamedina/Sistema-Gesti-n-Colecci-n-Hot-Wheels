import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark hw-navbar sticky-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <i className="fa-solid fa-car-side" style={{ color: '#ff6b00', fontSize: '1.5rem' }}></i>
          <span className="hw-brand">HW Collection</span>
        </NavLink>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item"><NavLink className="nav-link hw-nav-link" to="/">          <i className="fa-solid fa-house me-1"></i>Inicio</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link hw-nav-link" to="/collection"><i className="fa-solid fa-list me-1"></i>Mi Colección</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link hw-nav-link" to="/categories"> <i className="fa-solid fa-tags me-1"></i>Categorías</NavLink></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}