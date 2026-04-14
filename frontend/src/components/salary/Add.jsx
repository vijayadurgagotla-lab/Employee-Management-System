import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { fetchDepartments, fetchEmployeesByDepartment } from "../../utils/EmployeeHelper";

const Add = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    department: "",
    employeeId: id || "",
    basicSalary: "",
    allowances: "",
    deductions: "",
    payDate: ""
  });

  useEffect(() => {
    fetchDepartments(setDepartments);  
  }, []);

  const handleDepartmentChange = async (e) => {
    const deptId = e.target.value;
    setFormData({ ...formData, department: deptId });
    fetchEmployeesByDepartment(deptId, setEmployees);  
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/salary/add",
        formData,
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }
      );
      if (response.data.success) {
        navigate("/admin-dashboard/employees");
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error);
      }
    }
  };

  return (
    <div className="employee-container">
      <div className="edit-card">
        <h3 className="department-title">Add New Salary</h3>
        <form onSubmit={handleSubmit} className="add-employee-form">
          <div className="form-grid">

            {/* Department */}
            <div className="form-group">
              <label>Department</label>
              <select name="department" onChange={handleDepartmentChange} required>
                <option value="">Select Department</option>
                {departments.map((dep) => (
                  <option key={dep._id} value={dep._id}>
                    {dep.dep_name}
                  </option>
                ))}
              </select>
            </div>

            {/* Employee */}
            <div className="form-group">
              <label>Employee</label>
              <select
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                required
              >
                <option value="">Select Employee</option>
                {employees.map((emp) => (
                  <option key={emp._id} value={emp._id}>
                    {emp.userId.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Basic Salary */}
            <div className="form-group">
              <label>Basic Salary</label>
              <input
                type="number"
                name="basicSalary"
                placeholder="Insert Salary"
                onChange={handleChange}
                required
              />
            </div>

            {/* Allowances */}
            <div className="form-group">
              <label>Allowances</label>
              <input
                type="number"
                name="allowances"
                placeholder="Monthly Allowances"
                onChange={handleChange}
                required
              />
            </div>

            {/* Deductions */}
            <div className="form-group">
              <label>Deductions</label>
              <input
                type="number"
                name="deductions"
                placeholder="Monthly Deductions"
                onChange={handleChange}
                required
              />
            </div>

            {/* Pay Date */}
            <div className="form-group">
              <label>Pay Date</label>
              <input
                type="date"
                name="payDate"
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button type="submit" className="add-btn submit-btn">
            Add Salary
          </button>
        </form>
      </div>
    </div>
  );
};

export default Add;