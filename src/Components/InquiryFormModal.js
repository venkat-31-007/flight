import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axiosInstance from "../api/axiosConfig";
 
function InquiryFormModal({ show, onHide, flight }) {
  const today = new Date().toISOString().split("T")[0];
 
  const [formData, setFormData] = useState({
    bookingOptions: "ONE_WAY",
    departureDate: today,
    returnDate: "",
    passengerCount: 1,
    contactNumber: "",
    preferredContactTime: "",
  });
 
  const [loading, setLoading] = useState(false);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!flight) return;
 
    const payload = {
      flightId: flight.flightId,
      bookingOptions: formData.bookingOptions,
      departureDate: formData.departureDate,
      returnDate:
        formData.bookingOptions === "ONE_WAY" ? null : formData.returnDate,
      passengerCount: parseInt(formData.passengerCount),
      contactNumber: formData.contactNumber,
      email: "", // backend will infer from JWT, so you can keep blank
      preferredContactTime: formData.preferredContactTime,
      passengers: [],
    };
 
    try {
      setLoading(true);
      await axiosInstance.post("/inquiries", payload);
      alert("Inquiry created successfully!");
      onHide();
    } catch (error) {
      console.error("Error creating inquiry:", error);
      alert("Failed to create inquiry. Please check your details.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <Modal show={show} onHide={onHide} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Send Inquiry for {flight.airline}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="mb-3 border-bottom pb-2">
          <h6 className="fw-bold text-primary">Flight Details</h6>
          <p className="mb-1">
            ✈️ {flight.departureLocation} → {flight.arrivalLocation}
          </p>
          <p className="mb-1">
            Departure: {new Date(flight.departureTime).toLocaleString()}
          </p>
          <p className="mb-1">
            Arrival: {new Date(flight.arrivalTime).toLocaleString()}
          </p>
          <p className="mb-1">
            Price: ₹{flight.price} | Seats: {flight.seatsAvailable}
          </p>
        </div>
 
        <Form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <Form.Label>Booking Option</Form.Label>
              <Form.Select
                name="bookingOptions"
                value={formData.bookingOptions}
                onChange={handleChange}
                required
              >
                <option value="ONE_WAY">One Way</option>
                <option value="ROUND_TRIP">Round Trip</option>
              </Form.Select>
            </div>
 
            <div className="col-md-6 mb-3">
              <Form.Label>Departure Date</Form.Label>
              <Form.Control
                type="date"
                name="departureDate"
                value={formData.departureDate}
                min={today}
                onChange={handleChange}
                required
              />
            </div>
 
            {formData.bookingOptions !== "ONE_WAY" && (
              <div className="col-md-6 mb-3">
                <Form.Label>Return Date</Form.Label>
                <Form.Control
                  type="date"
                  name="returnDate"
                  value={formData.returnDate}
                  min={formData.departureDate}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
 
            <div className="col-md-6 mb-3">
              <Form.Label>Passenger Count</Form.Label>
              <Form.Control
                type="number"
                name="passengerCount"
                min="1"
                value={formData.passengerCount}
                onChange={handleChange}
                required
              />
            </div>
 
            <div className="col-md-6 mb-3">
              <Form.Label>Contact Number</Form.Label>
              <Form.Control
                type="tel"
                name="contactNumber"
                placeholder="Enter contact number"
                value={formData.contactNumber}
                onChange={handleChange}
                required
              />
            </div>
 
            <div className="col-md-6 mb-3">
              <Form.Label>Preferred Contact Time</Form.Label>
              <Form.Control
                type="text"
                name="preferredContactTime"
                placeholder="e.g., 9 AM - 5 PM"
                value={formData.preferredContactTime}
                onChange={handleChange}
              />
            </div>
          </div>
 
          <div className="text-center mt-3">
            <Button
              variant="primary"
              type="submit"
              disabled={loading}
              className="px-4"
            >
              {loading ? "Submitting..." : "Submit Inquiry"}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
 
export default InquiryFormModal;
 