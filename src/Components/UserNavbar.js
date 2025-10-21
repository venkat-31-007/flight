// src/components/UserNavbar.js
import React from "react";
import { Link, useNavigate } from "react-router-dom";
 
function UserNavbar() {
  const navigate = useNavigate();
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  })();
 
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };
 
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top" style={{ padding: "0.6rem 1.5rem" }}>
      <div className="container-fluid">
        {/* Logo -> goes to user dashboard */}
        <Link to="/user/dashboard" className="navbar-brand fw-bold text-primary">
          ✈️ Skylink
        </Link>
 
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
 
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/flights">Flights</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/my-inquiries">My Inquiries</Link>
            </li>
            <li className="nav-item mx-2">
              <Link className="nav-link" to="/my-bookings">My Bookings</Link>
            </li>
 
            <li className="nav-item dropdown mx-3">
              <a className="nav-link dropdown-toggle text-primary fw-semibold" href="#" id="userDropdown" role="button" data-bs-toggle="dropdown">
                👤 {user?.email ? user.email.split("@")[0] : "User"}
              </a>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
                <li className="dropdown-item text-muted">{user?.email}</li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                  <button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
 
export default UserNavbar;


 