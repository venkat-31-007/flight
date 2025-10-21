import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";
 
function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
 
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
 
  // Render nothing if user is not admin
  if (!user || user.role !== "ADMIN") return null;
 
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top shadow-sm custom-navbar">
      <div className="container-fluid">
        {/* Website Name */}
        <Link className="navbar-brand fw-bold" to="/admin/dashboard">
          ✈️ SKYLINK
        </Link>
 
        {/* Toggle button for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
 
        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/admin/dashboard">
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/admin/manage-flights">
                Manage Flights
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link nav-hover" to="/admin/manage-inquiries">
                Manage Inquiries
              </Link>
            </li>
            <li className="nav-item ms-3">
              <button
                onClick={handleLogout}
                className="btn btn-outline-light btn-sm px-3"
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
 
export default Navbar;
 
 