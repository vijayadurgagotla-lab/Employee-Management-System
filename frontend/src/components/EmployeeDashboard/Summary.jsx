import React from "react";
import { useAuth } from "../../context/authContex.jsx";

const EmployeeSummary = () => {
  const { user } = useAuth();

  return (
    <div className="summary-container">
      <div className="welcome-card">
        <div className="profile-image-wrapper">
          {user?.profileImage ? (
            <img
              src={`http://localhost:5000/${user.profileImage}`}
              alt="Profile"
              className="profile-image"
            />
          ) : (
            <div className="profile-placeholder">👤</div>
          )}
        </div>
        <div className="welcome-info">
          <h2>Welcome Back</h2>
          <p>{user?.name}</p>
        </div>
      </div>
    </div>
  );
};

export default EmployeeSummary;