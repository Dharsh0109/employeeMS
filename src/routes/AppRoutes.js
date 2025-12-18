import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Employees from '../pages/Employees';
import EmployeeDetails from '../pages/EmployeeDetails';
import AddEmployee from '../pages/AddEmployee';
import EditEmployee from '../pages/EditEmployee';
import Departments from '../pages/Departments';
import Attendance from '../pages/Attendance';
import AttendanceReport from '../pages/AttendanceReport';
import Profile from '../pages/Profile';
import ProtectedRoute from '../components/ProtectedRoute';
import Header from '../components/Header';

const AppRoutes = () => {
  const isAuthenticated = localStorage.getItem('user');

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={
        isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
      } />
      <Route path="/*" element={
        <ProtectedRoute>
          <div className="app-layout">
            <Header />
            <div className="content">
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/employees" element={<Employees />} />
                <Route path="/employees/:id" element={<EmployeeDetails />} />
                <Route path="/add-employee" element={<AddEmployee />} />
                <Route path="/edit-employee/:id" element={<EditEmployee />} />
                <Route path="/departments" element={<Departments />} />
                <Route path="/attendance" element={<Attendance />} />
                <Route path="/attendance-report" element={<AttendanceReport />} />
                <Route path="/profile" element={<Profile />} />
              </Routes>
            </div>
          </div>
        </ProtectedRoute>
      } />
    </Routes>
  );
};

export default AppRoutes;