import React from "react";
import { useAuth } from "../../context/authContex.jsx";
import { useNavigate } from "react-router-dom";

const EmployeeNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <span className="welcome-text">Welcome, {user?.name}</span>
      </div>
      <div className="nav-right">
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default EmployeeNavbar;