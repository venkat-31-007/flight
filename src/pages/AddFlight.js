import React, { useState } from "react";
import axiosInstance from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import "./AddEditFlight.css";
 
function AddFlight() {
  const navigate = useNavigate();
  const [flight, setFlight] = useState({
    airline: "",
    departureLocation: "",
    arrivalLocation: "",
    departureTime: "",
    arrivalTime: "",
    price: "",
    duration: "",
    seatsAvailable: "",
    rating: ""
  });
  const [error, setError] = useState("");
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...flight, [name]: value };
 
    // auto duration calc
    if (name === "departureTime" || name === "arrivalTime") {
      const dep = new Date(updated.departureTime);
      const arr = new Date(updated.arrivalTime);
      if (dep && arr && arr > dep) {
        const diffMs = arr - dep;
        const diffH = Math.floor(diffMs / (1000 * 60 * 60));
        const diffM = Math.floor((diffMs / (1000 * 60)) % 60);
        updated.duration = `${diffH}h ${diffM}m`;
        setError("");
      } else if (dep && arr && arr <= dep) {
        setError("Arrival time must be after departure time!");
        updated.duration = "";
      }
    }
 
    setFlight(updated);
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const dep = new Date(flight.departureTime);
    const arr = new Date(flight.arrivalTime);
    if (arr <= dep) {
      setError("Arrival must be after departure!");
      return;
    }
    try {
      await axiosInstance.post("/flights/add", flight);
      alert("Flight added successfully!");
      navigate("/admin/manage-flights");
    } catch (err) {
      console.error(err);
      setError("Failed to add flight. Please check details.");
    }
  };
 
  return (
    <div className="flight-form-container">
      <div className="form-card">
        <h3 className="text-center text-primary mb-3">Add Flight</h3>
        {error && <div className="alert alert-danger">{error}</div>}
 
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Airline</label>
              <input type="text" name="airline" className="form-control" value={flight.airline} onChange={handleChange} required />
            </div>
 
            <div className="col-md-6 mb-3">
              <label>Price (₹)</label>
              <input type="number" name="price" className="form-control" value={flight.price} onChange={handleChange} required />
            </div>
 
            <div className="col-md-6 mb-3">
              <label>Departure Location</label>
              <input type="text" name="departureLocation" className="form-control" value={flight.departureLocation} onChange={handleChange} required />
            </div>
 
            <div className="col-md-6 mb-3">
              <label>Arrival Location</label>
              <input type="text" name="arrivalLocation" className="form-control" value={flight.arrivalLocation} onChange={handleChange} required />
            </div>
 
            <div className="col-md-6 mb-3">
              <label>Departure Time</label>
              <input type="datetime-local" name="departureTime" className="form-control" value={flight.departureTime} onChange={handleChange} required />
            </div>
 
            <div className="col-md-6 mb-3">
              <label>Arrival Time</label>
              <input type="datetime-local" name="arrivalTime" className="form-control" value={flight.arrivalTime} onChange={handleChange} required />
            </div>
 
            <div className="col-md-4 mb-3">
              <label>Duration</label>
              <input type="text" name="duration" className="form-control" value={flight.duration} readOnly />
            </div>
 
            <div className="col-md-4 mb-3">
              <label>Seats Available</label>
              <input type="number" name="seatsAvailable" className="form-control" value={flight.seatsAvailable} onChange={handleChange} required />
            </div>
 
            <div className="col-md-4 mb-3">
              <label>Rating</label>
              <input type="number" step="0.1" min="1" max="5" name="rating" className="form-control" value={flight.rating} onChange={handleChange} />
            </div>
          </div>
 
          <button type="submit" className="btn btn-primary w-100 mt-3">Add Flight</button>
        </form>
      </div>
    </div>
  );
}
 
export default AddFlight;
 