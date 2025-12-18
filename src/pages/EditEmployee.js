import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { loadFromLocalStorage, saveToLocalStorage } from '../utils/helpers';
import '../styles/EditEmployee.css';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: '',
    status: 'Active',
    image: ''
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        let data = loadFromLocalStorage('emsData');

        if (!data || !data.employees) {
          const response = await fetch('/data.json');
          data = await response.json();
          saveToLocalStorage('emsData', data);
        }

        setDepartments(data.departments);

        const employee = data.employees.find(emp => emp.id === id);
        if (employee) setFormData(employee);
      } catch (error) {
        console.error('Error loading employee data:', error);
      }
    };

    loadData();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = loadFromLocalStorage('emsData');

    const updatedEmployees = data.employees.map(emp =>
      emp.id === id ? { ...formData } : emp
    );

    saveToLocalStorage('emsData', {
      ...data,
      employees: updatedEmployees
    });

    navigate('/employees');
  };

  return (
    <div className="edit-employee">
      <div className="form-header">
        <h2>Edit Employee</h2>
        <button className="back-btn" onClick={() => navigate('/employees')}>
          Back to Employees
        </button>
      </div>

      <form className="employee-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Department:</label>
          <select name="department" value={formData.department} onChange={handleChange} required>
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept.id} value={dept.name}>{dept.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Designation:</label>
          <input type="text" name="designation" value={formData.designation} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Joining Date:</label>
          <input type="date" name="joiningDate" value={formData.joiningDate} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Status:</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="form-group">
          <label>Image URL:</label>
          <input type="text" name="image" value={formData.image || ''} onChange={handleChange} placeholder="/images/emp1.jpg" />
        </div>

        <button type="submit" className="submit-btn">Update Employee</button>
      </form>
    </div>
  );
};

export default EditEmployee;
