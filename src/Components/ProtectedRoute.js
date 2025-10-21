// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
 
const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};
 
export default function ProtectedRoute({ children, adminOnly = false }) {
  const token = localStorage.getItem("token");
  const user = getStoredUser();
 
  if (!token || !user) {
    // not authenticated
    return <Navigate to="/login" replace />;
  }
  if (adminOnly && String(user.role).toUpperCase() !== "ADMIN") {
    // not authorized
    return <Navigate to="/user/dashboard" replace />;
  }
  return children;
}
 