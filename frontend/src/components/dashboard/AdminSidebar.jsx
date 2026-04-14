
import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/ashoka-automonus-logo.png"; // ✅ import logo

const AdminSidebar = () => {
  return (
    <div className="sidebar">

      <div className="logo">
        <img src={logo} alt="Ashoka Logo" className="sidebar-logo-img" /> {/* ✅ logo image */}
        <h3>ASHOKA</h3>
        <h3>Employee MS</h3>
      </div>

      <div className="menu">

        {/* Dashboard */}
        <NavLink
          to="/admin-dashboard"
          end
          className={({ isActive }) =>
            isActive ? "menu-box active" : "menu-box"
          }
        >
          <span className="icon">📊</span>
          <span>Dashboard</span>
        </NavLink>

        {/* Employees */}
        <NavLink
          to="/admin-dashboard/employees"
          className={({ isActive }) =>
            isActive ? "menu-box active" : "menu-box"
          }
        >
          <span className="icon">👨‍💼</span>
          <span>Employees</span>
        </NavLink>

        {/* Departments */}
        <NavLink
          to="/admin-dashboard/departments"
          className={({ isActive }) =>
            isActive ? "menu-box active" : "menu-box"
          }
        >
          <span className="icon">🏢</span>
          <span>Departments</span>
        </NavLink>

        {/* Leaves */}
        <NavLink
          to="/admin-dashboard/leaves"
          className={({ isActive }) =>
            isActive ? "menu-box active" : "menu-box"
          }
        >
          <span className="icon">📝</span>
          <span>Leaves</span>
        </NavLink>

        {/* Salary */}
        <NavLink
          to="/admin-dashboard/salary"
          className={({ isActive }) =>
            isActive ? "menu-box active" : "menu-box"
          }
        >
          <span className="icon">💰</span>
          <span>Salary</span>
        </NavLink>

        {/* Settings */}
        <NavLink
          to="/admin-dashboard/settings"
          className={({ isActive }) =>
            isActive ? "menu-box active" : "menu-box"
          }
        >
          <span className="icon">⚙️</span>
          <span>Settings</span>
        </NavLink>

      </div>

    </div>
  );
};

export default AdminSidebar;