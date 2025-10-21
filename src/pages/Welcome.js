import React from "react";
import { Link } from "react-router-dom";
import "./Welcome.css";
 
function Welcome() {
  return (
    <div className="welcome-page d-flex flex-column justify-content-between">
      {/* Navbar Section */}
      <nav className="navbar navbar-expand-lg navbar-dark px-4 py-3">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <h3 className="text-white fw-bold m-0">✈️ SKYLINK</h3>
          <Link to="/login" className="btn btn-outline-light px-4">
            Login
          </Link>
        </div>
      </nav>
 
      {/* Hero Section */}
      <div className="text-center text-white mt-auto mb-auto">
        <h1 className="display-4 fw-bold">Welcome to Skylink</h1>
        <p className="lead mb-4">
          Discover and compare flights with ease. Your journey starts here.
        </p>
        <Link to="/register" className="btn btn-primary btn-lg px-5 py-2">
          Get Started
        </Link>
      </div>
 
      {/* Footer */}
      <footer className="text-center text-light mb-3 small">
        © {new Date().getFullYear()} Skylink. All rights reserved.
      </footer>
    </div>
  );
}
 
export default Welcome;
 