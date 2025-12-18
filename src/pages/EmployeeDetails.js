import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/helpers';
import '../styles/EmployeeDetails.css';

const EmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        let data = loadFromLocalStorage('emsData');
        if (!data) {
          const response = await fetch('/data.json');
          data = await response.json();
        }
        
        const foundEmployee = data.employees.find(emp => emp.id === id);
        setEmployee(foundEmployee);
      } catch (error) {
        console.error('Error loading employee:', error);
      }
    };

    loadEmployee();
  }, [id]);

  if (!employee) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="employee-details">
      <div className="details-header">
        <h2>Employee Details</h2>
        <button className="back-btn" onClick={() => navigate('/employees')}>
          Back to Employees
        </button>
      </div>
      
      <div className="details-content">
        <div className="employee-image">
          <img 
            src={employee.image || '/images/default-avatar.png'} 
            alt={employee.name}
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/200x200/3b82f6/ffffff?text=${employee.name.charAt(0)}`;
            }}
          />
        </div>
        <div className="employee-info">
          <div className="detail-item">
            <label>Name:</label>
            <span>{employee.name}</span>
          </div>
          <div className="detail-item">
            <label>Email:</label>
            <span>{employee.email}</span>
          </div>
          <div className="detail-item">
            <label>Phone:</label>
            <span>{employee.phone}</span>
          </div>
          <div className="detail-item">
            <label>Department:</label>
            <span>{employee.department}</span>
          </div>
          <div className="detail-item">
            <label>Designation:</label>
            <span>{employee.designation}</span>
          </div>
          <div className="detail-item">
            <label>Joining Date:</label>
            <span>{new Date(employee.joiningDate).toLocaleDateString()}</span>
          </div>
          <div className="detail-item">
            <label>Status:</label>
            <span className={`status ${employee.status.toLowerCase()}`}>
              {employee.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetails;