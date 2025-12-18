import React from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">Employee Management System</h1>
        <nav className="nav-menu">
          <NavLink to="/dashboard" className="nav-link">
            Dashboard
          </NavLink>
          <NavLink to="/employees" className="nav-link">
            Employees
          </NavLink>
          <NavLink to="/departments" className="nav-link">
            Departments
          </NavLink>
          <NavLink to="/attendance" className="nav-link">
            Attendance
          </NavLink>
          <NavLink to="/profile" className="nav-link">
            Profile
          </NavLink>
        </nav>
        <div className="header-right">
          <span className="user-name">Welcome, {user.name || 'Admin'}</span>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;