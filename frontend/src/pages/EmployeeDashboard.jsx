
import React from "react";
import { Outlet } from "react-router-dom";
import EmployeeSidebar from "../components/EmployeeDashboard/Sidebar.jsx";
import EmployeeNavbar from "../components/EmployeeDashboard/Navbar.jsx";

const EmployeeDashboard = () => {
  return (
    <div className="dashboard-container">
      <EmployeeSidebar />
      <div className="main-section">
        <EmployeeNavbar />
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;