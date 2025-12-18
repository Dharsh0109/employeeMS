import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadFromLocalStorage, saveToLocalStorage } from '../utils/helpers';
import '../styles/Employees.css';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadEmployees = async () => {
      try {
        let data = loadFromLocalStorage('emsData');

        if (!data || !data.employees) {
          const response = await fetch('/data.json');
          data = await response.json();
          saveToLocalStorage('emsData', data);
        }

        setEmployees(data.employees);
      } catch (error) {
        console.error('Error loading employees:', error);
      }
    };

    loadEmployees();
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;

    const updatedEmployees = employees.filter(emp => emp.id !== id);
    setEmployees(updatedEmployees);

    const data = loadFromLocalStorage('emsData');
    saveToLocalStorage('emsData', {
      ...data,
      employees: updatedEmployees
    });
  };

  return (
    <div className="employees">
      <div className="employees-header">
        <h2>Employees</h2>
        <button className="add-btn" onClick={() => navigate('/add-employee')}>
          Add New Employee
        </button>
      </div>

      <div className="employees-table">
        <table>
          <thead>
            <tr>
              <th>Photo</th>
              <th>Name</th>
              <th>Department</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr key={employee.id}>
                <td>
                  <img 
                    src={employee.image} 
                    alt={employee.name} 
                    style={{ width: '40px', height: '40px', borderRadius: '50%' }}
                  />
                </td>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.designation}</td>
                <td>
                  <span className={`status ${employee.status.toLowerCase()}`}>
                    {employee.status}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button
                      className="view-btn"
                      onClick={() => navigate(`/employees/${employee.id}`)}
                    >
                      View
                    </button>
                    <button
                      className="edit-btn"
                      onClick={() => navigate(`/edit-employee/${employee.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(employee.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Employees;
