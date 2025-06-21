import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './dashboard.css';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-main">Black</span><span className="logo-accent">Magnet</span>
      </div>
      <div className="sidebar-nav">
        <ul>
          <li onClick={() => navigate('/dashboard')} className={isActive('/dashboard') ? 'nav-active' : ''}>Dashboard</li>
          <li onClick={() => navigate('/about')} className={isActive('/about') ? 'nav-active' : ''}>About</li>
          <li onClick={() => navigate('/services')} className={isActive('/services') ? 'nav-active' : ''}>Services</li>
          <li onClick={() => navigate('/destination')} className={isActive('/destination') ? 'nav-active' : ''}>Destinations</li>
        </ul>
      </div>
      <button className="sidebar-logout" onClick={() => navigate('/login')}>Logout</button>
    </div>
  );
}