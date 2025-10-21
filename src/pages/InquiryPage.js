// src/pages/InquiryPage.js
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import UserNavbar from "../Components/UserNavbar";
import axiosInstance from "../api/axiosConfig";
 
const todayStr = () => new Date().toISOString().split("T")[0];
 
function emptyPassenger() {
  return { firstName: "", lastName: "", age: "", gender: "" };
}
 
export default function InquiryPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const flight = location.state?.flight || null;
 
  // If user navigated here directly, redirect to flights
  useEffect(() => {
    if (!flight) navigate("/flights");
  }, [flight, navigate]);
 
  // load user email from localStorage (AuthContext sets it)
  let storedUser = null;
  try {
    storedUser = JSON.parse(localStorage.getItem("user"));
  } catch {}
  const userEmail = storedUser?.email || "";
 
  // form state (match InquiryRequestDTO)
  const [bookingOptions, setBookingOptions] = useState("ONE_WAY");
  const [departureDate, setDepartureDate] = useState(todayStr());
  const [returnDate, setReturnDate] = useState("");
  const [passengerCount, setPassengerCount] = useState(1);
  const [contactNumber, setContactNumber] = useState("");
  const [preferredContactTime, setPreferredContactTime] = useState("");
  const [passengers, setPassengers] = useState([emptyPassenger()]); // dynamic passenger list
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
 
  // when passengerCount changes, sync passengers array length
  useEffect(() => {
    const n = Math.max(1, Number(passengerCount) || 1);
    setPassengerCount(n);
    setPassengers((prev) => {
      const arr = [...prev];
      if (arr.length < n) {
        while (arr.length < n) arr.push(emptyPassenger());
      } else if (arr.length > n) {
        arr.length = n;
      }
      return arr;
    });
  }, [passengerCount]);
 
  const isReturnRequired = () => {
    const opt = (bookingOptions || "").toUpperCase();
    return opt === "ROUND_TRIP" || opt === "MULTI_CITY";
  };
 
  const validate = () => {
    setErrorMsg("");
    if (!flight?.flightId) return "Invalid flight selected.";
    if (!bookingOptions) return "Booking option is required.";
    if (!departureDate) return "Departure date is required.";
    if (new Date(departureDate) < new Date(todayStr())) return "Departure date cannot be in the past.";
    if (isReturnRequired() && !returnDate) return "Return date is required for round trip or multi-city.";
    if (isReturnRequired() && new Date(returnDate) < new Date(departureDate)) return "Return date must be same or after departure date.";
    if (!contactNumber || contactNumber.trim().length < 6) return "Contact number is required (at least 6 digits).";
    if (!userEmail) return "User email not found — please login again.";
    if (!Number(passengerCount) || Number(passengerCount) < 1) return "At least one passenger is required.";
    // passenger details basic checks
    for (let i = 0; i < passengers.length; i++) {
      const p = passengers[i];
      if (!p.firstName || !p.lastName) return `Passenger ${i + 1}: first and last name are required.`;
      if (!p.age || isNaN(Number(p.age)) || Number(p.age) <= 0) return `Passenger ${i + 1}: valid age is required.`;
    }
    return null;
  };
 
  const submit = async (e) => {
    e && e.preventDefault();
    const v = validate();
    if (v) {
      setErrorMsg(v);
      return;
    }
 
    const payload = {
      flightId: flight.flightId,
      bookingOptions,
      departureDate, // yyyy-mm-dd
      returnDate: isReturnRequired() ? returnDate : null,
      passengerCount: Number(passengerCount),
      contactNumber,
      email: userEmail,
      preferredContactTime: preferredContactTime || null,
      passengers: passengers.map((p) => ({
        firstName: p.firstName,
        lastName: p.lastName,
        age: Number(p.age),
        gender: p.gender || null,
      })),
    };
 
    try {
      setLoading(true);
      setErrorMsg("");
      const res = await axiosInstance.post("/inquiries", payload);
      // success
      setLoading(false);
      navigate("/my-inquiries", { replace: true });
    } catch (err) {
      setLoading(false);
      const serverMsg = err?.response?.data || err?.response?.data?.message || err.message;
      setErrorMsg(String(serverMsg || "Failed to create inquiry"));
    }
  };
 
  const updatePassenger = (index, field, value) => {
    setPassengers((prev) => {
      const arr = [...prev];
      arr[index] = { ...arr[index], [field]: value };
      return arr;
    });
  };
 
  if (!flight) return null;
 
  return (
    <>
      <UserNavbar />
      <div className="container mt-5 pt-4">
        <h3 className="mb-3">Send Inquiry</h3>
 
        <div className="row">
          <div className="col-md-5">
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">{flight.airline}</h5>
                <p className="mb-1">{flight.departureLocation} → {flight.arrivalLocation}</p>
                <p className="small text-muted">Departure: {flight.departureTime ? new Date(flight.departureTime).toLocaleString() : "-"}</p>
                <p className="small text-muted">Price: ₹{flight.price}</p>
                <p className="small text-muted">Seats available: {flight.seatsAvailable ?? "-"}</p>
              </div>
            </div>
          </div>
 
          <div className="col-md-7">
            <div className="card mb-4">
              <div className="card-body">
                <form onSubmit={submit}>
                  {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
 
                  <div className="mb-3">
                    <label className="form-label">Booking Option</label>
                    <select className="form-select" value={bookingOptions} onChange={(e) => setBookingOptions(e.target.value)}>
                      <option value="ONE_WAY">One Way</option>
                      <option value="ROUND_TRIP">Round Trip</option>
                      <option value="MULTI_CITY">Multi City</option>
                    </select>
                  </div>
 
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Departure Date</label>
                      <input type="date" className="form-control" value={departureDate} min={todayStr()} onChange={(e) => setDepartureDate(e.target.value)} />
                    </div>
 
                    {isReturnRequired() && (
                      <div className="col-md-6">
                        <label className="form-label">Return Date</label>
                        <input type="date" className="form-control" value={returnDate} min={departureDate || todayStr()} onChange={(e) => setReturnDate(e.target.value)} />
                      </div>
                    )}
 
                    <div className="col-md-6">
                      <label className="form-label">Passengers count</label>
                      <input type="number" className="form-control" min="1" value={passengerCount} onChange={(e) => setPassengerCount(e.target.value)} />
                    </div>
 
                    <div className="col-md-6">
                      <label className="form-label">Contact Number</label>
                      <input type="tel" className="form-control" value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} />
                    </div>
 
                    <div className="col-md-12">
                      <label className="form-label">Preferred Contact Time (optional)</label>
                      <input className="form-control" value={preferredContactTime} onChange={(e) => setPreferredContactTime(e.target.value)} placeholder="e.g. 9 AM - 5 PM" />
                    </div>
 
                    <div className="col-md-12">
                      <label className="form-label">Email (we will use your account email)</label>
                      <input className="form-control" type="email" value={userEmail} readOnly />
                    </div>
                  </div>
 
                  <hr className="my-3" />
 
                  <h6>Passenger Details</h6>
                  <p className="text-muted small">Fill details for each passenger</p>
 
                  {passengers.map((p, idx) => (
                    <div className="card mb-3" key={idx}>
                      <div className="card-body">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <strong>Passenger {idx + 1}</strong>
                          <small className="text-muted">Age &amp; gender required</small>
                        </div>
 
                        <div className="row g-2">
                          <div className="col-md-4">
                            <input className="form-control" placeholder="First name" value={p.firstName} onChange={(e) => updatePassenger(idx, "firstName", e.target.value)} />
                          </div>
                          <div className="col-md-4">
                            <input className="form-control" placeholder="Last name" value={p.lastName} onChange={(e) => updatePassenger(idx, "lastName", e.target.value)} />
                          </div>
                          <div className="col-md-2">
                            <input className="form-control" placeholder="Age" type="number" min="0" value={p.age} onChange={(e) => updatePassenger(idx, "age", e.target.value)} />
                          </div>
                          <div className="col-md-2">
                            <select className="form-select" value={p.gender} onChange={(e) => updatePassenger(idx, "gender", e.target.value)}>
                              <option value="">Gender</option>
                              <option value="MALE">Male</option>
                              <option value="FEMALE">Female</option>
                              <option value="OTHER">Other</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
 
                  <div className="d-flex justify-content-between mt-3">
                    <button type="button" className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Back</button>
                    <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? "Submitting..." : "Submit Inquiry"}</button>
                  </div>
                </form>
              </div>
            </div> {/* card */}
          </div>
        </div>
      </div>
    </>
  );
}
 