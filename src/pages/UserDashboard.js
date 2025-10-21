// src/pages/UserDashboard.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosConfig";
import UserNavbar from "../Components/UserNavbar";
import "./UserDashboard.css";
 
export default function UserDashboard() {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [flightsCount, setFlightsCount] = useState(0);
 
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [tripType, setTripType] = useState("ONE_WAY");
  const [passengers, setPassengers] = useState(1);
 
  const today = new Date().toISOString().split("T")[0];
 
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [inqRes, flightRes] = await Promise.all([
          axiosInstance.get("/inquiries/my"),
          axiosInstance.get("/flights"),
        ]);
        setInquiries(inqRes.data || []);
        setFlightsCount(Array.isArray(flightRes.data) ? flightRes.data.length : (flightRes.data?.content?.length || 0));
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };
    fetchData();
  }, []);
 
  const handleSearch = (e) => {
    e && e.preventDefault();
    // Pass search params to flights page using location.state (ViewFlights will detect it)
    navigate("/flights", {
      state: {
        q: {
          departureLocation: from,
          arrivalLocation: to,
          departureDate: departDate,
          returnDate: tripType === "ONE_WAY" ? null : returnDate,
          passengerCount: passengers,
          bookingOptions: tripType,
        },
      },
    });
  };
 
  const totalInquiries = inquiries.length;
  const confirmed = inquiries.filter((i) => i.status === "CONFIRMED").length;
  const pending = inquiries.filter((i) => i.status === "PENDING").length;
 
  return (
    <>
      <UserNavbar />
 
      <div className="user-hero">
        <div className="hero-overlay">
          <div className="container py-5">
            <h1 className="hero-title">Find the best flights with Skylink</h1>
            <p className="hero-sub">Fast. Simple. Everywhere.</p>
 
            {/* Search bar */}
            <form className="search-bar card shadow p-4 mt-4" onSubmit={handleSearch}>
              <div className="d-flex mb-3">
                <div className="form-check me-3">
                  <input className="form-check-input" type="radio" name="tripType" id="oneway" value="ONE_WAY" checked={tripType === "ONE_WAY"} onChange={() => setTripType("ONE_WAY")} />
                  <label className="form-check-label small fw-semibold" htmlFor="oneway">One Way</label>
                </div>
                <div className="form-check">
                  <input className="form-check-input" type="radio" name="tripType" id="roundtrip" value="ROUND_TRIP" checked={tripType === "ROUND_TRIP"} onChange={() => setTripType("ROUND_TRIP")} />
                  <label className="form-check-label small fw-semibold" htmlFor="roundtrip">Return</label>
                </div>
              </div>
 
              <div className="row g-3 align-items-end">
                <div className="col-md-3">
                  <label className="form-label small">From</label>
                  <input type="text" className="form-control" placeholder="City or airport" value={from} onChange={(e) => setFrom(e.target.value)} required />
                </div>
 
                <div className="col-md-3">
                  <label className="form-label small">To</label>
                  <input type="text" className="form-control" placeholder="City or airport" value={to} onChange={(e) => setTo(e.target.value)} required />
                </div>
 
                <div className="col-md-2">
                  <label className="form-label small">Depart</label>
                  <input type="date" className="form-control" value={departDate} min={today} onChange={(e) => setDepartDate(e.target.value)} required />
                </div>
 
                {tripType === "ROUND_TRIP" && (
                  <div className="col-md-2">
                    <label className="form-label small">Return</label>
                    <input type="date" className="form-control" value={returnDate} min={departDate || today} onChange={(e) => setReturnDate(e.target.value)} />
                  </div>
                )}
 
                <div className="col-md-2">
                  <label className="form-label small">Passengers</label>
                  <input type="number" className="form-control" min="1" value={passengers} onChange={(e) => setPassengers(e.target.value)} />
                </div>
 
                <div className="col-md-12 col-lg-1 d-flex justify-content-end">
                  <button className="btn btn-primary w-100" type="submit">Search</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
 
      <div className="container mt-5">
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="card shadow-sm p-3 text-center"><div className="small text-muted">Total Inquiries</div><div className="h4 fw-bold text-primary">{totalInquiries}</div></div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm p-3 text-center"><div className="small text-muted">Confirmed</div><div className="h4 fw-bold text-success">{confirmed}</div></div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm p-3 text-center"><div className="small text-muted">Pending</div><div className="h4 fw-bold text-warning">{pending}</div></div>
          </div>
          <div className="col-md-3">
            <div className="card shadow-sm p-3 text-center"><div className="small text-muted">Available Flights</div><div className="h4 fw-bold text-info">{flightsCount}</div></div>
          </div>
        </div>
 
        <div className="card shadow-sm">
          <div className="card-header"><h6 className="mb-0">Recent Inquiries</h6></div>
          <div className="card-body">
            {inquiries.length === 0 ? <p className="text-muted mb-0">No recent inquiries.</p> : (
              <div className="table-responsive">
                <table className="table table-hover align-middle text-center mb-0">
                  <thead className="table-light"><tr><th>ID</th><th>Flight</th><th>Route</th><th>Departure</th><th>Status</th></tr></thead>
                  <tbody>
                    {inquiries.slice(0, 3).map((inq) => (
                      <tr key={inq.inquiryId}>
                        <td>{inq.inquiryId}</td>
                        <td>{inq.flight?.airline || "-"}</td>
                        <td>{inq.flight?.departureLocation} → {inq.flight?.arrivalLocation}</td>
                        <td>{inq.departureDate}</td>
                        <td><span className={`badge ${inq.status === "CONFIRMED" ? "bg-success" : inq.status === "CANCELLED" ? "bg-danger" : "bg-warning text-dark"}`}>{inq.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}


 
 