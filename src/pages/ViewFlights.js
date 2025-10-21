import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosConfig";
import UserNavbar from "../Components/UserNavbar";
import "./ViewFlights.css";
 
export default function ViewFlights() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
 
  useEffect(() => {
    const fetchFlights = async () => {
      try {
        setLoading(true);
        setError("");
 
        // Check if user searched from dashboard
        const query = location.state?.q;
 
        let res;
        if (query && query.departureLocation && query.arrivalLocation) {
          // user searched flights
          res = await axiosInstance.get("/flights/search", {
            params: {
              from: query.departureLocation,
              to: query.arrivalLocation,
              date: query.departureDate,
              passengers: query.passengerCount || 1,
            },
          });
        } else {
          // show all available flights
          res = await axiosInstance.get("/flights");
        }
 
        let allFlights = res.data || [];
        // Hide past flights
        const now = new Date();
        allFlights = allFlights.filter((f) => new Date(f.departureTime) > now);
 
        setFlights(allFlights);
      } catch (err) {
        console.error("Error fetching flights:", err);
        setError("Failed to load flights.");
      } finally {
        setLoading(false);
      }
    };
 
    fetchFlights();
  }, [location.state]);
 
  const handleInquiry = (flight) => {
    navigate("/inquiry", { state: { flight } });
  };
 
  return (
    <>
      <UserNavbar />
      <div className="container mt-5 pt-5">
        <h2 className="text-center text-primary mb-4">Available Flights</h2>
 
        {loading && <p className="text-center text-muted">Loading flights...</p>}
        {error && <p className="text-center text-danger">{error}</p>}
 
        {!loading && !error && flights.length === 0 && (
          <p className="text-center text-muted">No matching flights found.</p>
        )}
 
        <div className="row g-4">
          {flights.map((flight) => (
            <div key={flight.flightId} className="col-md-4">
              <div className="card flight-card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title fw-bold text-primary">{flight.airline}</h5>
                  <p className="card-text mb-1">
                    <strong>{flight.departureLocation}</strong> →{" "}
                    <strong>{flight.arrivalLocation}</strong>
                  </p>
                  <p className="text-muted small mb-1">
                    Depart: {new Date(flight.departureTime).toLocaleString()}
                  </p>
                  <p className="text-muted small mb-1">
                    Arrival: {new Date(flight.arrivalTime).toLocaleString()}
                  </p>
                  <p className="text-muted small mb-1">
                    Duration: {flight.duration || "-"}
                  </p>
                  <p className="fw-semibold mb-1">₹{flight.price}</p>
                  <p className="small text-muted mb-2">
                    Seats Available: {flight.seatsAvailable}
                  </p>
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => handleInquiry(flight)}
                  >
                    Send Inquiry
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

 
 