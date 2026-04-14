import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const columns = [
  {
    name: "S No",
    selector: (row) => row.sno,
    width: "70px",
  },
  {
    name: "Image",
    selector: (row) => row.profileImage,
    width: "80px",
  },
  {
    name: "Name",
    selector: (row) => row.name,
  },
  {
    name: "DOB",
    selector: (row) => row.dob,
  },
  {
    name: "Department",
    selector: (row) => row.department,
  },
  {
    name: "Action",
    selector: (row) => row.action,
    width: "280px",
  },
];

export const fetchDepartments = async (setDepartments) => {
  try {
    const response = await axios.get("http://localhost:5000/api/department", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
    if (response.data.success) {
      setDepartments(response.data.departments);
    }
  } catch (error) {
    console.log(error);
  }
};

export const fetchEmployeesByDepartment = async (deptId, setEmployees) => {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/employee/department/${deptId}`,
      {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      }
    );
    if (response.data.success) {
      setEmployees(response.data.employees);
    }
  } catch (error) {
    console.log(error);
  }
};

export const EmployeeButtons = ({ _id, onEmployeeDelete }) => {
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    const confirm = window.confirm("Do you want to delete this employee?");
    if (confirm) {
      try {
        const response = await axios.delete(
          `http://localhost:5000/api/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`
            }
          }
        );
        if (response.data.success) {
          onEmployeeDelete(id);
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error);
        }
      }
    }
  };

  return (
    <div className="action-btns">
      <button
        className="view-btn"
        onClick={() => navigate(`/admin-dashboard/employee/${_id}`)}
      >View</button>
      <button
        className="edit-btn"
        onClick={() => navigate(`/admin-dashboard/employee-edit/${_id}`)}
      >Edit</button>
      <button
        className="salary-btn"
        onClick={() => navigate(`/admin-dashboard/employee-salary/${_id}`)}
      >Salary</button>
      <button
        className="leave-btn"
        onClick={() => navigate(`/admin-dashboard/employee-leave/${_id}`)}
      >Leave</button>
    </div>
  );
};