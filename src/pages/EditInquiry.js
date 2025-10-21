// src/pages/EditInquiry.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosConfig";
import UserNavbar from "../Components/UserNavbar";
 
export default function EditInquiry() {
  const { inquiryId } = useParams();
  const navigate = useNavigate();
  const [inquiry, setInquiry] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    const loadInquiry = async () => {
      try {
        const res = await axiosInstance.get(`/inquiries/${inquiryId}`);
        setInquiry(res.data);
      } catch (err) {
        console.error("Error loading inquiry:", err);
        alert("Inquiry not found.");
        navigate("/my-inquiries");
      } finally {
        setLoading(false);
      }
    };
    loadInquiry();
  }, [inquiryId, navigate]);
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInquiry({ ...inquiry, [name]: value });
  };
 
  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = inquiry.passengers.map((p, i) =>
      i === index ? { ...p, [field]: value } : p
    );
    setInquiry({ ...inquiry, passengers: updatedPassengers });
  };
 
  const handleAddPassenger = () => {
    setInquiry({
      ...inquiry,
      passengers: [...inquiry.passengers, { name: "", age: "", gender: "MALE" }],
    });
  };
 
  const handleRemovePassenger = (index) => {
    const updatedPassengers = inquiry.passengers.filter((_, i) => i !== index);
    setInquiry({ ...inquiry, passengers: updatedPassengers });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axiosInstance.put(`/inquiries/${inquiryId}`, inquiry);
      alert("Inquiry updated successfully!");
      navigate("/my-inquiries");
    } catch (err) {
      console.error("Error updating inquiry:", err);
      alert("Failed to update inquiry.");
    } finally {
      setSaving(false);
    }
  };
 
  if (loading) {
    return (
      <>
        <UserNavbar />
        <div className="text-center mt-5">Loading...</div>
      </>
    );
  }
 
  if (!inquiry) return null;
 
  return (
    <>
      <UserNavbar />
      <div className="container mt-5">
        <h3 className="text-center text-primary fw-bold mb-4">Edit Inquiry</h3>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Departure Location</label>
              <input
                type="text"
                name="departureLocation"
                value={inquiry.departureLocation || ""}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Arrival Location</label>
              <input
                type="text"
                name="arrivalLocation"
                value={inquiry.arrivalLocation || ""}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
          </div>
 
          <div className="row">
            <div className="col-md-6 mb-3">
              <label>Departure Date</label>
              <input
                type="date"
                name="departureDate"
                value={inquiry.departureDate || ""}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-md-6 mb-3">
              <label>Return Date</label>
              <input
                type="date"
                name="returnDate"
                value={inquiry.returnDate || ""}
                onChange={handleChange}
                className="form-control"
              />
            </div>
          </div>
 
          <div className="mb-3">
            <label>Contact Number</label>
            <input
              type="text"
              name="contactNumber"
              value={inquiry.contactNumber || ""}
              onChange={handleChange}
              className="form-control"
            />
          </div>
 
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={inquiry.email || ""}
              onChange={handleChange}
              className="form-control"
            />
          </div>
 
          {/* Passengers Section */}
          <div className="card shadow-sm p-3 mb-4">
            <h5 className="text-secondary">Passengers</h5>
            {inquiry.passengers.map((p, index) => (
              <div key={index} className="row align-items-end mt-2">
                <div className="col-md-4">
                  <label>Name</label>
                  <input
                    type="text"
                    value={p.name}
                    onChange={(e) =>
                      handlePassengerChange(index, "name", e.target.value)
                    }
                    className="form-control"
                  />
                </div>
                <div className="col-md-3">
                  <label>Age</label>
                  <input
                    type="number"
                    value={p.age}
                    onChange={(e) =>
                      handlePassengerChange(index, "age", e.target.value)
                    }
                    className="form-control"
                  />
                </div>
                <div className="col-md-3">
                  <label>Gender</label>
                  <select
                    value={p.gender}
                    onChange={(e) =>
                      handlePassengerChange(index, "gender", e.target.value)
                    }
                    className="form-select"
                  >
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                <div className="col-md-2 text-end">
                  <button
                    type="button"
                    className="btn btn-danger mt-2"
                    onClick={() => handleRemovePassenger(index)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-outline-primary mt-3"
              onClick={handleAddPassenger}
            >
              + Add Passenger
            </button>
          </div>
 
          <div className="text-center">
            <button
              type="submit"
              className="btn btn-success px-4"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
 