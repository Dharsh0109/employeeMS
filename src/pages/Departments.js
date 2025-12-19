import React, { useState, useEffect } from 'react';
import ApiService from '../services/api';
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
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const response = await ApiService.getAllDepartments();
      setDepartments(response.data.departments);
    } catch (error) {
      console.error('Error loading departments:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingId) {
        await ApiService.updateDepartment(editingId, formData);
      } else {
        await ApiService.createDepartment(formData);
      }
      
      loadDepartments();
      setFormData({ name: '', description: '' });
      setShowForm(false);
      setEditingId(null);
    } catch (error) {
      console.error('Error saving department:', error);
      alert('Failed to save department');
    }
  };

  const handleEdit = (department) => {
    setFormData({
      name: department.name,
      description: department.description
    });
    setEditingId(department._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await ApiService.deleteDepartment(id);
        loadDepartments();
      } catch (error) {
        console.error('Error deleting department:', error);
        alert('Failed to delete department');
      }
    }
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
              <button type="button" className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
      
      <div className="departments-list">
        {departments.map(department => (
          <div key={department._id} className="department-card">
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
                onClick={() => handleDelete(department._id)}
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