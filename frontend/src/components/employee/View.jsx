import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const View = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          setEmployee(response.data.employee);
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      }
    };
    fetchEmployee();
  }, [id]);

  if (!employee) return <p>Loading...</p>;

  return (
    <div className="employee-container">
      <div className="view-card">
        <h3 className="department-title">Employee Details</h3>
        <div className="view-content">

          {/* Profile Image */}
          <div className="view-image">
            <img
              src={`http://localhost:5000/uploads/${employee.profileImage}`}
              alt={employee.userId.name}
            />
          </div>

          {/* Details */}
          <div className="view-details">
            <div className="view-row">
              <span className="view-label">Name:</span>
              <span className="view-value">{employee.userId.name}</span>
            </div>
            <div className="view-row">
              <span className="view-label">Employee ID:</span>
              <span className="view-value">{employee.employeeId}</span>
            </div>
            <div className="view-row">
              <span className="view-label">Date of Birth:</span>
              <span className="view-value">
                {new Date(employee.dob).toLocaleDateString()}
              </span>
            </div>
            <div className="view-row">
              <span className="view-label">Gender:</span>
              <span className="view-value">{employee.gender}</span>
            </div>
            <div className="view-row">
              <span className="view-label">Department:</span>
              <span className="view-value">{employee.department.dep_name}</span>
            </div>
            <div className="view-row">
              <span className="view-label">Marital Status:</span>
              <span className="view-value">{employee.maritalStatus}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default View;