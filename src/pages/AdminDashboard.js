import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosConfig";
import Navbar from "../Components/Navbar";
import "./AdminDashboard.css";
 
function AdminDashboard() {
  const navigate = useNavigate();
 
  const [totalFlights, setTotalFlights] = useState(0);
  const [totalInquiries, setTotalInquiries] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
 
  // Fetch counts from backend
  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const flightsRes = await axiosInstance.get("/flights");
        setTotalFlights(flightsRes.data.length);
 
        const inquiriesRes = await axiosInstance.get("/inquiries/all");
        setTotalInquiries(inquiriesRes.data.length);
 
        const bookingsRes = await axiosInstance.get("/bookings");
        setTotalBookings(bookingsRes.data.length);
      } catch (error) {
        console.error("Error fetching counts", error);
      }
    };
    fetchCounts();
  }, []);
 
  return (
    <div className="admin-dashboard-container">
      <div className="admin-dashboard-content">
        <h2 className="admin-title">Admin Dashboard</h2>
 
        <div className="stats-section">
          <div className="stat-card">
            <h4>Total Flights</h4>
            <p>{totalFlights}</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/manage-flights")}
            >
              Manage Flights
            </button>
          </div>
 
          <div className="stat-card">
            <h4>Total Inquiries</h4>
            <p>{totalInquiries}</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/manage-inquiries")}
            >
              Manage Inquiries
            </button>
          </div>
 
          <div className="stat-card">
            <h4>Total Bookings</h4>
            <p>{totalBookings}</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate("/admin/manage-bookings")}
            >
              Manage Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
 
export default AdminDashboard;

 
 
 
 
 