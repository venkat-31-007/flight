// src/App.js
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
 
import Navbar from "./Components/Navbar";           // ensure folder name is `components`
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import Register from "./pages/Register";
 
import AdminDashboard from "./pages/AdminDashboard";
import ManageFlights from "./pages/ManageFlights";
import AddFlight from "./pages/AddFlight";         // admin add page
import EditFlight from "./pages/EditFlight";
import ManageInquiries from "./pages/ManageInquiries";
import ManageBookings from "./pages/ManageBookings";
 
import UserDashboard from "./pages/UserDashboard";
import ViewFlights from "./pages/ViewFlights";     // IMPORTANT: this shows flights list
import InquiryPage from "./pages/InquiryPage";
import MyInquiries from "./pages/MyInquiries";

import BookFlight from "./pages/BookFlight";
import MyBookings from "./pages/MyBookings";
import EditInquiry from "./pages/EditInquiry";
 
function App() {
  const location = useLocation();
  const hideNavbar = ["/", "/login", "/register"].includes(location.pathname);
 
  return (
    <>
      {!hideNavbar && <Navbar />}
 
      <Routes>
        {/* Public */}
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
 
        {/* Admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/manage-flights" element={<ManageFlights />} />
        <Route path="/admin/add-flight" element={<AddFlight />} />
        <Route path="/admin/edit-flight/:id" element={<EditFlight />} />
        <Route path="/admin/manage-inquiries" element={<ManageInquiries />} />
        <Route path="/admin/manage-bookings" element={<ManageBookings />} />
 
        {/* User */}
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/flights" element={<ViewFlights />} />      {/* <--- show list here */}
        <Route path="/inquiry" element={<InquiryPage />} />
        <Route path="/my-inquiries" element={<MyInquiries />} />

        <Route path="/book-flight/:inquiryId" element={<BookFlight />} />
        <Route path="/my-bookings" element={<MyBookings />}/>
        <Route path="/edit-inquiry/:inquiryId" element={<EditInquiry />}/>
      </Routes>
    </>
  );
}
 
export default App;
 