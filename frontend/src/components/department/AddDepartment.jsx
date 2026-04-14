
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';  

const AddDepartment = () => {
  const [department, setDepartment] = useState({
    dep_name: '',
    description: ''
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  };

  const handleSubmit = async (e) => {  
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:5000/api/department/add',
        department,
        {
          headers: {
            "Authorization": `Bearer ${localStorage.getItem('token')}` 
          }
        }
      );
      if (response.data.success) {
        navigate("/admin-dashboard/departments");
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  return (
    <div className="add-dep-wrapper">
      <div className="add-dep-card">
        <h3 className="add-dep-title">Add New Department</h3>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Department Name</label>
            <input
              type="text"
              name="dep_name"
              onChange={handleChange}
              placeholder="Department Name"
              className="add-dep-input"
            />
          </div>
          <div className="input-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Description"
              onChange={handleChange}
              className="add-dep-input"
              rows="4"
            />
          </div>
          <button type="submit" className="add-dep-btn">
            Add Department
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddDepartment;