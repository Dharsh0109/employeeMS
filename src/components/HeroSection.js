import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HeroSection.css';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">Streamline Your Workforce Management</h1>
        <p className="hero-subtitle">
          Comprehensive employee management solution for modern businesses
        </p>
        <button 
          className="hero-cta"
          onClick={() => navigate('/employees')}
        >
          Manage Employees
        </button>
      </div>
      <div className="hero-image">
        <div className="hero-placeholder">
          <span>📊</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;