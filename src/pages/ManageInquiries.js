// import React, { useEffect, useState } from "react";
// import axiosInstance from "../api/axiosConfig";
// import { Modal } from "react-bootstrap";
 
// function ManageInquiries() {
//   const [inquiries, setInquiries] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState("");
//   const [selectedInquiry, setSelectedInquiry] = useState(null);
//   const [showModal, setShowModal] = useState(false);
 
//   const fetchInquiries = async () => {
//     try {
//       const res = await axiosInstance.get("/inquiries/all");
//       const data = Array.isArray(res.data)
//         ? res.data
//         : res.data.content || res.data.data || [];
//       setInquiries(data);
//       setLoading(false);
//     } catch (error) {
//       console.error("Error fetching inquiries:", error);
//       setLoading(false);
//     }
//   };
 
//   useEffect(() => {
//     fetchInquiries();
//   }, []);
 
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this inquiry?")) return;
//     try {
//       await axiosInstance.delete(`/inquiries/${id}`);
//       alert("Inquiry deleted successfully");
//       fetchInquiries();
//       window.dispatchEvent(new CustomEvent("inquiryDeleted"));
//     } catch (error) {
//       console.error("Error deleting inquiry:", error);
//       alert("Error deleting inquiry");
//     }
//   };
 
//   const handleView = (inquiry) => {
//     setSelectedInquiry(inquiry);
//     setShowModal(true);
//   };
 
//   const handleStatusChange = async (inquiryId, newStatus) => {
//     try {
//       await axiosInstance.put(`/inquiries/${inquiryId}/status?status=${newStatus}`);
//       alert(`Inquiry status updated to ${newStatus}`);
//       fetchInquiries();
//     } catch (error) {
//       console.error("Error updating status:", error);
//       alert("Failed to update status");
//     }
//   };
 
//   const getStatusBadge = (status) => {
//     switch (status) {
//       case "CONFIRMED":
//         return <span className="badge bg-success">Confirmed</span>;
//       case "CANCELLED":
//         return <span className="badge bg-danger">Cancelled</span>;
//       default:
//         return <span className="badge bg-warning text-dark">Pending</span>;
//     }
//   };
 
//   const filteredInquiries = inquiries.filter((inq) => {
//     const q = search.toLowerCase();
//     return (
//       (inq.email || "").toLowerCase().includes(q) ||
//       (inq.contactNumber || "").toLowerCase().includes(q) ||
//       (inq.bookingOptions || "").toLowerCase().includes(q)
//     );
//   });
 
//   if (loading)
//     return (
//       <div className="text-center mt-5">
//         <div className="spinner-border text-primary" role="status"></div>
//         <p className="mt-2 text-muted">Loading inquiries...</p>
//       </div>
//     );
 
//   return (
//     <div className="container mt-5 pt-5">
//       <h3 className="text-primary fw-bold mb-4 text-center">📩 Manage Inquiries</h3>
 
//       <div className="d-flex justify-content-between align-items-center mb-3">
//         <h5 className="text-secondary">All Inquiries</h5>
//         <input
//           className="form-control w-25"
//           placeholder="🔍 Search inquiries..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>
 
//       {filteredInquiries.length === 0 ? (
//         <p className="text-center text-muted">No inquiries found.</p>
//       ) : (
//         <div className="table-responsive">
//           <table className="table table-bordered table-striped align-middle text-center">
//             <thead className="table-primary">
//               <tr>
//                 <th>ID</th>
//                 <th>Email</th>
//                 <th>Booking Option</th>
//                 <th>Departure</th>
//                 <th>Return</th>
//                 <th>Passengers</th>
//                 <th>Contact</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredInquiries.map((inq) => (
//                 <tr key={inq.inquiryId || inq.id}>
//                   <td>{inq.inquiryId || inq.id}</td>
//                   <td>{inq.email}</td>
//                   <td>{inq.bookingOptions}</td>
//                   <td>{inq.departureDate}</td>
//                   <td>{inq.returnDate || "-"}</td>
//                   <td>{inq.passengerCount}</td>
//                   <td>{inq.contactNumber}</td>
//                   <td>
//                     {getStatusBadge(inq.status || "PENDING")}
//                     <select
//                       className="form-select form-select-sm mt-2"
//                       value={inq.status || "PENDING"}
//                       onChange={(e) =>
//                         handleStatusChange(inq.inquiryId || inq.id, e.target.value)
//                       }
//                     >
//                       <option value="PENDING">Pending</option>
//                       <option value="CONFIRMED">Confirmed</option>
//                       <option value="CANCELLED">Cancelled</option>
//                     </select>
//                   </td>
 
//                   <td>
//                     <button
//                       onClick={() => handleView(inq)}
//                       className="btn btn-sm btn-outline-primary me-2"
//                     >
//                       View
//                     </button>
//                     <button
//                       onClick={() => handleDelete(inq.inquiryId || inq.id)}
//                       className="btn btn-sm btn-outline-danger"
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
 
//       <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>Inquiry Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedInquiry && (
//             <div>
//               <p>
//                 <strong>Booking Option:</strong> {selectedInquiry.bookingOptions}
//               </p>
//               <p>
//                 <strong>Flight ID:</strong> {selectedInquiry.flightId}
//               </p>
//               <p>
//                 <strong>Departure Date:</strong> {selectedInquiry.departureDate}
//               </p>
//               <p>
//                 <strong>Return Date:</strong> {selectedInquiry.returnDate || "-"}
//               </p>
//               <p>
//                 <strong>Status:</strong>{" "}
//                 {getStatusBadge(selectedInquiry.status || "PENDING")}
//               </p>
//               <p>
//                 <strong>Contact Number:</strong> {selectedInquiry.contactNumber}
//               </p>
//               <p>
//                 <strong>Email:</strong> {selectedInquiry.email}
//               </p>
//               <p>
//                 <strong>Preferred Contact Time:</strong>{" "}
//                 {selectedInquiry.preferredContactTime || "-"}
//               </p>
//               <p>
//                 <strong>Passenger Count:</strong> {selectedInquiry.passengerCount}
//               </p>
 
//               {selectedInquiry.passengers?.length > 0 && (
//                 <>
//                   <hr />
//                   <h6>Passengers:</h6>
//                   <table className="table table-sm table-bordered">
//                     <thead>
//                       <tr>
//                         <th>#</th>
//                         <th>Full Name</th>
//                         <th>Age</th>
//                         <th>Gender</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {selectedInquiry.passengers.map((p, idx) => (
//                         <tr key={idx}>
//                           <td>{idx + 1}</td>
//                           <td>{p.fullName}</td>
//                           <td>{p.age}</td>
//                           <td>{p.gender}</td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </>
//               )}
//             </div>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
//             Close
//           </button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// }
 
// export default ManageInquiries;
import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosConfig";
import { Modal } from "react-bootstrap";
import "./ManageInquiries.css";
 
function ManageInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [showModal, setShowModal] = useState(false);
 
  const fetchInquiries = async () => {
    try {
      const res = await axiosInstance.get("/inquiries/all");
      const data = Array.isArray(res.data)
        ? res.data
        : res.data.content || res.data.data || [];
      setInquiries(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching inquiries:", error);
      setLoading(false);
    }
  };
 
  useEffect(() => {
    fetchInquiries();
  }, []);
 
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      await axiosInstance.delete(`/inquiries/${id}`);
      alert("Inquiry deleted successfully");
      fetchInquiries();
      window.dispatchEvent(new CustomEvent("inquiryDeleted"));
    } catch (error) {
      console.error("Error deleting inquiry:", error);
      alert("Error deleting inquiry");
    }
  };
 
  const handleView = (inquiry) => {
    setSelectedInquiry(inquiry);
    setShowModal(true);
  };
 
  const handleStatusChange = async (inquiryId, newStatus) => {
    try {
      await axiosInstance.put(`/inquiries/${inquiryId}/status?status=${newStatus}`);
      alert(`Inquiry status updated to ${newStatus}`);
      fetchInquiries();
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Failed to update status");
    }
  };
 
  const getStatusBadge = (status) => {
    switch (status) {
      case "CONFIRMED":
        return <span className="badge bg-success">Confirmed</span>;
      case "CANCELLED":
        return <span className="badge bg-danger">Cancelled</span>;
      default:
        return <span className="badge bg-warning text-dark">Pending</span>;
    }
  };
 
  const filteredInquiries = inquiries.filter((inq) => {
    const q = search.toLowerCase();
    return (
      (inq.email || "").toLowerCase().includes(q) ||
      (inq.contactNumber || "").toLowerCase().includes(q) ||
      (inq.bookingOptions || "").toLowerCase().includes(q)
    );
  });
 
  if (loading)
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2 text-muted">Loading inquiries...</p>
      </div>
    );
 
  return (
    <div className="container manage-inquiries-container mt-5 pt-5">
      <h3 className="text-primary fw-bold mb-4 text-left">Manage Inquiries</h3>
 
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="text-secondary">All Inquiries</h5>
        <input
          className="form-control w-25"
          placeholder="🔍 Search inquiries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
 
      {filteredInquiries.length === 0 ? (
        <p className="text-center text-muted">No inquiries found.</p>
      ) : (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-striped align-middle text-center mb-0">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Booking Option</th>
                <th>Departure</th>
                <th>Return</th>
                <th>Passengers</th>
                <th>Contact</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInquiries.map((inq) => (
                <tr key={inq.inquiryId || inq.id}>
                  <td>{inq.inquiryId || inq.id}</td>
                  <td>{inq.email}</td>
                  <td>{inq.bookingOptions}</td>
                  <td>{inq.departureDate}</td>
                  <td>{inq.returnDate || "-"}</td>
                  <td>{inq.passengerCount}</td>
                  <td>{inq.contactNumber}</td>
                  <td>
                    {getStatusBadge(inq.status || "PENDING")}
                    <select
                      className="form-select form-select-sm mt-2"
                      value={inq.status || "PENDING"}
                      onChange={(e) =>
                        handleStatusChange(inq.inquiryId || inq.id, e.target.value)
                      }
                    >
                      <option value="PENDING">Pending</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="CANCELLED">Cancelled</option>
                    </select>
                  </td>
 
                  <td>
                    <button
                      onClick={() => handleView(inq)}
                      className="btn btn-sm btn-outline-primary me-2"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(inq.inquiryId || inq.id)}
                      className="btn btn-sm btn-outline-danger"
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
 
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Inquiry Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedInquiry && (
            <div className="inquiry-details">
              <p>
                <strong>Booking Option:</strong> {selectedInquiry.bookingOptions}
              </p>
              <p>
                <strong>Flight ID:</strong> {selectedInquiry.flightId}
              </p>
              <p>
                <strong>Departure Date:</strong> {selectedInquiry.departureDate}
              </p>
              <p>
                <strong>Return Date:</strong> {selectedInquiry.returnDate || "-"}
              </p>
              <p>
                <strong>Status:</strong> {getStatusBadge(selectedInquiry.status || "PENDING")}
              </p>
              <p>
                <strong>Contact Number:</strong> {selectedInquiry.contactNumber}
              </p>
              <p>
                <strong>Email:</strong> {selectedInquiry.email}
              </p>
              <p>
                <strong>Preferred Contact Time:</strong>{" "}
                {selectedInquiry.preferredContactTime || "-"}
              </p>
              <p>
                <strong>Passenger Count:</strong> {selectedInquiry.passengerCount}
              </p>
 
              {selectedInquiry.passengers?.length > 0 && (
                <>
                  <hr />
                  <h6>Passengers:</h6>
                  <table className="table table-sm table-bordered">
                    <thead>
                      <tr className="table-secondary">
                        <th>#</th>
                        <th>Full Name</th>
                        <th>Age</th>
                        <th>Gender</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedInquiry.passengers.map((p, idx) => (
                        <tr key={idx}>
                          <td>{idx + 1}</td>
                          <td>{p.fullName || p.name}</td>
                          <td>{p.age}</td>
                          <td>{p.gender}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
            Close
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
 
export default ManageInquiries;
 
 