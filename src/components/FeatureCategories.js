import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/FeatureCategories.css';

const FeatureCategories = () => {
  const navigate = useNavigate();

  const categories = [
    {
      id: 1,
      title: 'Employee Management',
      description: 'Add, edit, and manage employee records',
      icon: '👥',
      path: '/employees'
    },
    {
      id: 2,
      title: 'Department Control',
      description: 'Organize and manage departments',
      icon: '🏢',
      path: '/departments'
    },
    {
      id: 3,
      title: 'Attendance Tracking',
      description: 'Monitor and track employee attendance',
      icon: '📅',
      path: '/attendance'
    },
    {
      id: 4,
      title: 'Reports & Analytics',
      description: 'Generate detailed reports and insights',
      icon: '📊',
      path: '/attendance-report'
    }
  ];

  return (
    <section className="feature-categories">
      <h2>Core Features</h2>
      <div className="categories-grid">
        {categories.map(category => (
          <div 
            key={category.id} 
            className="category-card"
            onClick={() => navigate(category.path)}
          >
            <div className="category-icon">{category.icon}</div>
            <h3>{category.title}</h3>
            <p>{category.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureCategories;