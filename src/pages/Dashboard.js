import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import AboutBrand from '../components/AboutBrand';
import FeatureCategories from '../components/FeatureCategories';
import DashboardCard from '../components/DashboardCard';
import { loadFromLocalStorage, saveToLocalStorage } from '../utils/helpers';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    leavesApplied: 0,
    leavesPending: 0,
    leavesRejected: 0
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        let data = loadFromLocalStorage('emsData');
        if (!data) {
          const response = await fetch('/data.json');
          data = await response.json();
          saveToLocalStorage('emsData', data);
        }

        const leavesApplied = data.attendance.filter(a => a.status === 'Leave').length;

        setStats({
          totalEmployees: data.employees.length,
          totalDepartments: data.departments.length,
          leavesApplied: leavesApplied,
          leavesPending: Math.floor(leavesApplied * 0.3),
          leavesRejected: Math.floor(leavesApplied * 0.1)
        });
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      }
    };

    loadData();
  }, []);

  return (
    <div className="dashboard">
      <HeroSection />
      <AboutBrand />
      <FeatureCategories />
      
      <div className="stats-section">
        <h2>Quick Stats</h2>
        <div className="dashboard-cards">
          <DashboardCard
            title="Total Employees"
            count={stats.totalEmployees}
            navigateTo="/employees"
          />
          <DashboardCard
            title="Total Departments"
            count={stats.totalDepartments}
            navigateTo="/departments"
          />
          <DashboardCard
            title="Leaves Applied"
            count={stats.leavesApplied}
            navigateTo="/attendance-report"
          />
          <DashboardCard
            title="Leaves Pending"
            count={stats.leavesPending}
            navigateTo="/attendance-report"
          />
          <DashboardCard
            title="Leaves Rejected"
            count={stats.leavesRejected}
            navigateTo="/attendance-report"
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;