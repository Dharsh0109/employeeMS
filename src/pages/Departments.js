import React, { useState, useEffect } from 'react';
import {
  loadFromLocalStorage,
  saveToLocalStorage,
  generateId
} from '../utils/helpers';
import '../styles/Departments.css';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    const loadDepartments = async () => {
      try {
        
        let data = loadFromLocalStorage('emsData');

        if (!data || !data.departments) {
          const response = await fetch('/data.json');
          data = await response.json();
          saveToLocalStorage('emsData', data);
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

    let updatedDepartments;

    if (editingId) {
      updatedDepartments = departments.map(dept =>
        dept.id === editingId
          ? { ...dept, ...formData }
          : dept
      );
    } else {
      const newDepartment = {
        id: generateId(),
        ...formData
      };
      updatedDepartments = [...departments, newDepartment];
    }

    setDepartments(updatedDepartments);

    const data = loadFromLocalStorage('emsData');
    saveToLocalStorage('emsData', {
      ...data,
      departments: updatedDepartments
    });

    setFormData({ name: '', description: '' });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (department) => {
    setFormData({
      name: department.name,
      description: department.description
    });
    setEditingId(department.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this department?'))
      return;

    const updatedDepartments = departments.filter(
      dept => dept.id !== id
    );

    setDepartments(updatedDepartments);

    
    const data = loadFromLocalStorage('emsData');
    saveToLocalStorage('emsData', {
      ...data,
      departments: updatedDepartments
    });
  };

  const handleCancel = () => {
    setFormData({ name: '', description: '' });
    setShowForm(false);
    setEditingId(null);
  };

  return (
    <div className="departments">
      <div className="departments-header">
        <h2>Departments</h2>
        <button
          className="add-btn"
          onClick={() => setShowForm(true)}
        >
          Add New Department
        </button>
      </div>

      {showForm && (
        <div className="department-form">
          <h3>{editingId ? 'Edit Department' : 'Add New Department'}</h3>

          <form onSubmit={handleSubmit}>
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
              <label>Description:</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">
                {editingId ? 'Update' : 'Add'} Department
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="departments-list">
        {departments.map(department => (
          <div key={department.id} className="department-card">
            <h3>{department.name}</h3>
            <p>{department.description}</p>

            <div className="department-actions">
              <button
                className="edit-btn"
                onClick={() => handleEdit(department)}
              >
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(department.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Departments;
