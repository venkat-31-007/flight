import React from "react";
import { Link } from "react-router-dom";
 
function NotFound() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h1 className="display-3 text-danger fw-bold">404</h1>
      <p className="fs-5 text-muted mb-4">Page not found</p>
      <Link to="/" className="btn btn-primary px-4">
        Back to Home
      </Link>
    </div>
  );
}
 
export default NotFound;
 