import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadFromLocalStorage, saveToLocalStorage, generateId } from '../utils/helpers';
import '../styles/AddEmployee.css';

const AddEmployee = () => {
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: '',
    status: 'Active'
  });

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        let data = loadFromLocalStorage('emsData');
        if (!data) {
          const response = await fetch('/data.json');
          data = await response.json();
        }
        setDepartments(data.departments);
      } catch (error) {
        console.error('Error loading departments:', error);
      }
    };

    loadDepartments();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newEmployee = {
      id: generateId(),
      ...formData,
      image: '/images/default-avatar.png'
    };

    const data = loadFromLocalStorage('emsData') || { employees: [], departments: [], attendance: [] };
    const updatedData = {
      ...data,
      employees: [...data.employees, newEmployee]
    };
    saveToLocalStorage('emsData', updatedData);
    
    navigate('/employees');
  };

  return (
    <div className="add-employee">
      <div className="form-header">
        <h2>Add New Employee</h2>
        <button className="back-btn" onClick={() => navigate('/employees')}>
          Back to Employees
        </button>
      </div>
      
      <form className="employee-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Department:</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.name}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="form-group">
          <label>Designation:</label>
          <input
            type="text"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Joining Date:</label>
          <input
            type="date"
            name="joiningDate"
            value={formData.joiningDate}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Status:</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
        
        <button type="submit" className="submit-btn">Add Employee</button>
      </form>
    </div>
  );
};

export default AddEmployee;