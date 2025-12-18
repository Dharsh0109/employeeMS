import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/DashboardCard.css';

const DashboardCard = ({ title, count, navigateTo }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (navigateTo) {
      navigate(navigateTo);
    }
  };

  return (
    <div className="dashboard-card" onClick={handleClick}>
      <h3 className="card-title">{title}</h3>
      <p className="card-count">{count}</p>
    </div>
  );
};

export default DashboardCard;