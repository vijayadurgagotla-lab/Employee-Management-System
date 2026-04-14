
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/authContex.jsx";
import logo from "../../assets/ashoka-automonus-logo.png";

const EmployeeSidebar = () => {
  const { user } = useAuth();
  const [empId, setEmpId] = useState(null);

  useEffect(() => {
    const fetchEmpId = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/employee/profile/${user._id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (res.data.success) setEmpId(res.data.employee._id);
      } catch (error) {
        console.log(error.message);
      }
    };
    if (user) fetchEmpId();
  }, [user]);

  return (
    <div className="sidebar">
      <div className="logo">
        <img src={logo} alt="Ashoka Logo" className="sidebar-logo-img" />
        <h3>ASHOKA</h3>
        <h3>Employee MS</h3>
      </div>

      <div className="menu">
        <NavLink
          to="/employee-dashboard"
          end
          className={({ isActive }) => isActive ? "menu-box active" : "menu-box"}
        >
          <span className="icon">📊</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to={empId ? `/employee-dashboard/profile/${empId}` : "#"}
          className={({ isActive }) => (isActive && empId) ? "menu-box active" : "menu-box"}
        >
          <span className="icon">👤</span>
          <span>My Profile</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/leaves"
          className={({ isActive }) => isActive ? "menu-box active" : "menu-box"}
        >
          <span className="icon">📝</span>
          <span>Leaves</span>
        </NavLink>

        <NavLink
          to={`/employee-dashboard/salary/${user._id}`}
          className={({ isActive }) => isActive ? "menu-box active" : "menu-box"}
        >
          <span className="icon">💰</span>
          <span>Salary</span>
        </NavLink>

        <NavLink
          to="/employee-dashboard/settings"
          className={({ isActive }) => isActive ? "menu-box active" : "menu-box"}
        >
          <span className="icon">⚙️</span>
          <span>Setting</span>
        </NavLink>
      </div>
    </div>
  );
};

export default EmployeeSidebar;