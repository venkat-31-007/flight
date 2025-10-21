import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosConfig";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import "./ManageFlights.css";
 
function ManageFlights() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
 
  useEffect(() => {
    fetchFlights();
  }, []);
 
  const fetchFlights = async () => {
    try {
      const res = await axiosInstance.get("/flights");
      setFlights(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching flights:", error);
      setLoading(false);
    }
  };
 
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this flight?")) return;
    try {
      await axiosInstance.delete(`/flights/delete/${id}`);
      alert("Flight deleted successfully!");
      fetchFlights();
    } catch (err) {
      console.error(err);
      alert("Failed to delete flight");
    }
  };
 
  const handleEdit = (flight) => {
    navigate(`/admin/edit-flight/${flight.flightId}`, { state: { flight } });
  };
 
  const handleAddFlight = () => {
    navigate("/admin/add-flight");
  };
 
  return (
    <div className="manage-flights-page">
      <Navbar />
      <div className="container mt-5 pt-5">
        <div className="header-section">
          <h3 className="text-primary fw-bold">Manage Flights</h3>
          <button className="btn btn-success" onClick={handleAddFlight}>
            + Add Flight
          </button>
        </div>
 
        {loading ? (
          <p className="text-center mt-4">Loading flights...</p>
        ) : flights.length === 0 ? (
          <p className="text-center mt-4">No flights available.</p>
        ) : (
          <div className="table-responsive mt-4">
            <table className="table table-bordered table-striped align-middle shadow-sm">
              <thead className="table-primary">
                <tr>
                  <th>ID</th>
                  <th>Airline</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Departure</th>
                  <th>Arrival</th>
                  <th>Duration</th>
                  <th>Price (₹)</th>
                  <th>Seats</th>
                  <th>Rating</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {flights.map((f) => (
                  <tr key={f.flightId}>
                    <td>{f.flightId}</td>
                    <td>{f.airline}</td>
                    <td>{f.departureLocation}</td>
                    <td>{f.arrivalLocation}</td>
                    <td>{new Date(f.departureTime).toLocaleString()}</td>
                    <td>{new Date(f.arrivalTime).toLocaleString()}</td>
                    <td>{f.duration}</td>
                    <td>₹{f.price}</td>
                    <td>{f.seatsAvailable}</td>
                    <td>{f.rating}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        onClick={() => handleEdit(f)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(f.flightId)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
 
export default ManageFlights;
 