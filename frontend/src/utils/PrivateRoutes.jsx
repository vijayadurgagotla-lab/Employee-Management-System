
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContex.jsx";

const PrivateRoutes = ({ children, requiredRole }) => {
  const { user } = useAuth();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // ✅ Wait for auth to load
  if (token && !user) {
    return <div>Loading...</div>;
  }

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && role?.toLowerCase() !== requiredRole?.toLowerCase()) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateRoutes;