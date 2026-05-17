// Admin navigation component
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminNav() {
  const { logout } = useAuth();

  return (
    // Re-use the main `.navbar` classes so admin header gets the same polished look
    <nav className="navbar" role="navigation" aria-label="Admin navigation">
      <div className="navbar-container">
        <NavLink to="/admin/dashboard" className="logo" aria-label="Admin Dashboard">
          {/* Small logo mark + title to match main navbar */}
          <svg className="logo-mark" width="40" height="40" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
            <rect width="48" height="48" rx="10" fill="#0d47a1" />
            <text x="50%" y="60%" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="16" fill="#ffffff">HT</text>
          </svg>
          <div className="logo-text">
            <span className="brand-primary">Admin</span>
            <span className="brand-strong">Dashboard</span>
          </div>
        </NavLink>

        <div className="nav-links">
          <NavLink to="/admin/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Dashboard</NavLink>
          <NavLink to="/admin/users" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Active Users</NavLink>
          <NavLink to="/admin/tutors" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Active Tutors</NavLink>
          <NavLink to="/admin/requests" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>Tutor Requests</NavLink>

          {/* Use same logout style as main navbar for visual consistency */}
          <button onClick={logout} className="logout-btn" style={{ marginLeft: '0.5rem' }}>Logout</button>
        </div>
      </div>
    </nav>
  );
}