 
import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/dashboard/AdminSidebar";
import Navbar from "../components/dashboard/Navbar";
import AdminSummary from "../components/dashboard/Adminsummary";

const AdminDashboard = () => {
  return (
    <div className="dashboard-container">
      <AdminSidebar />
      <div className="main-section">
        <Navbar />
        <div className="content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;