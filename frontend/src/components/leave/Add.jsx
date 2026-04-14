
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/authContex.jsx";

const Add = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/leave/add",
        { ...formData, userId: user._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        alert("Leave request submitted successfully!");
        navigate("/employee-dashboard/leaves");
      }
    } catch (error) {
      if (error.response && !error.response.data.success) {
        alert(error.response.data.error || "Something went wrong!");
      }
    }
  };

  return (
    <div className="add-dep-wrapper">
      <div className="add-dep-card">
        <h3 className="add-dep-title">Request for Leave</h3>

        <div className="input-group">
          <label>Leave Type</label>
          <select
            name="leaveType"
            className="add-dep-input"
            onChange={handleChange}
            required
          >
            <option value="">Select Leave Type</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Casual Leave">Casual Leave</option>
            <option value="Annual Leave">Annual Leave</option>
            <option value="Maternity Leave">Maternity Leave</option>
            <option value="Paternity Leave">Paternity Leave</option>
            <option value="Unpaid Leave">Unpaid Leave</option>
          </select>
        </div>

        <div className="form-grid">
          <div className="input-group">
            <label>From Date</label>
            <input
              type="date"
              name="startDate"
              className="add-dep-input"
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>To Date</label>
            <input
              type="date"
              name="endDate"
              className="add-dep-input"
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="input-group">
          <label>Description</label>
          <textarea
            name="reason"
            className="add-dep-input"
            placeholder="Reason for leave"
            onChange={handleChange}
            required
          />
        </div>

        <button onClick={handleSubmit} className="add-dep-btn">
          Add Leave
        </button>
      </div>
    </div>
  );
};

export default Add;