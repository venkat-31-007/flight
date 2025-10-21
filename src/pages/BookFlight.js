
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosConfig";
import UserNavbar from "../Components/UserNavbar";
 
export default function BookFlight() {
  const { inquiryId } = useParams();
  const [inquiry, setInquiry] = useState(null);
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingInProgress, setBookingInProgress] = useState(false);
  const navigate = useNavigate();
 
  useEffect(() => {
    const fetchInquiryAndFlight = async () => {
      try {
        const res = await axiosInstance.get(`/inquiries/${inquiryId}`);
        setInquiry(res.data);
 
        if (res.data.flightId) {
          const flightRes = await axiosInstance.get(`/flights/${res.data.flightId}`);
          setFlight(flightRes.data);
        }
      } catch (err) {
        console.error("Error fetching inquiry:", err);
        alert("Failed to fetch inquiry details.");
      } finally {
        setLoading(false);
      }
    };
    fetchInquiryAndFlight();
  }, [inquiryId]);
 
  const handleConfirmBooking = async () => {
    if (!inquiry || !flight) return;
    setBookingInProgress(true);
 
    try {
      const bookingData = {
        flightId: inquiry.flightId,
        inquiryId: inquiry.inquiryId,
        bookingDate: new Date().toISOString().split("T")[0],
        passengers: inquiry.passengers,
      };
 
      await axiosInstance.post("/bookings", bookingData);
      alert("✅ Booking Successful!");
      navigate("/my-bookings");
    } catch (err) {
      console.error("Error creating booking:", err);
      if (err.response) {
        alert(`❌ Booking Failed: ${err.response.data.message || "Server Error"}`);
      } else {
        alert("❌ Booking Failed: Network or server issue");
      }
    } finally {
      setBookingInProgress(false);
    }
  };
 
  if (loading) {
    return (
      <>
        <UserNavbar />
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      </>
    );
  }
 
  if (!inquiry) {
    return (
      <>
        <UserNavbar />
        <div className="container text-center mt-5">
          <h4 className="text-danger">Inquiry not found.</h4>
        </div>
      </>
    );
  }
 
  const flightFare = flight?.price || 0;
  const totalFare = flightFare * (inquiry.passengerCount || 0);
 
  return (
    <>
      <UserNavbar />
      <div className="container mt-5 pt-4">
        <h3 className="text-center text-primary fw-bold mb-4">
          Confirm Your Booking
        </h3>
 
        {/* Flight Information */}
        <div className="card shadow p-4 mb-4">
          <h5 className="text-secondary mb-3">Flight Information</h5>
          <p><strong>Airline:</strong> {flight?.airline || "-"}</p>
          <p>
            <strong>Route:</strong>{" "}
            {flight?.departureLocation && flight?.arrivalLocation
              ? `${flight.departureLocation} → ${flight.arrivalLocation}`
              : "-"}
          </p>
          <p><strong>Departure Date:</strong> {inquiry.departureDate || "-"}</p>
          {inquiry.returnDate && (
            <p><strong>Return Date:</strong> {inquiry.returnDate}</p>
          )}
          <p><strong>Duration:</strong> {flight?.duration || "-"} </p>
        </div>
 
        {/* Passenger Details */}
        <div className="card shadow p-4 mb-4">
          <h5 className="text-secondary mb-3">Passenger Details</h5>
          {inquiry.passengers?.length > 0 ? (
            <ul>
              {inquiry.passengers.map((p, idx) => (
                <li key={idx}>
                  {p.name} ({p.gender}, {p.age})
                </li>
              ))}
            </ul>
          ) : (
            <p>No passengers added.</p>
          )}
        </div>
 
        {/* Booking Summary */}
        <div className="card shadow p-4 mb-4">
          <h5 className="text-secondary mb-3">Booking Summary</h5>
          <p><strong>Total Passengers:</strong> {inquiry.passengerCount}</p>
          <p><strong>Fare per Passenger:</strong> ₹{flightFare}</p>
          <p><strong>Total Fare:</strong> ₹{totalFare}</p>
          <p><strong>Booking Type:</strong> {inquiry.bookingOptions}</p>
        </div>
 
        {/* Return Flight Details */}
        {inquiry.returnDate && (
          <div className="card shadow p-4 mb-4 bg-light">
            <h5 className="text-secondary mb-3">Return Flight</h5>
            <p><strong>Return Date:</strong> {inquiry.returnDate}</p>
            <p>
              <strong>Route:</strong>{" "}
              {flight?.arrivalLocation && flight?.departureLocation
                ? `${flight.arrivalLocation} → ${flight.departureLocation}`
                : "-"}
            </p>
            <p><strong>Duration:</strong> {flight?.duration || "-"} hrs</p>
            <p><strong>Fare:</strong> ₹{flightFare}</p>
            <p><strong>Total Fare:</strong> ₹{totalFare}</p>
          </div>
        )}
 
        {/* Buttons */}
        <div className="text-center mb-5">
          <button
            className="btn btn-secondary me-3"
            onClick={() => navigate("/my-inquiries")}
          >
            ← Return to My Inquiries
          </button>
          <button
            className="btn btn-primary px-4"
            disabled={bookingInProgress}
            onClick={handleConfirmBooking}
          >
            {bookingInProgress ? "Processing..." : "Confirm Booking"}
          </button>
        </div>
      </div>
    </>
  );
}