// import React, { useEffect, useState } from "react";
// import axiosInstance from "../api/axiosConfig";
// import UserNavbar from "../Components/UserNavbar";
// import { useNavigate } from "react-router-dom";
// import { Collapse, Button } from "react-bootstrap";
 
// export default function MyInquiries() {
//   const [inquiries, setInquiries] = useState([]);
//   const [expanded, setExpanded] = useState({});
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();
 
//   // Fetch user's inquiries
//   useEffect(() => {
//     const fetchInquiries = async () => {
//       try {
//         const res = await axiosInstance.get("/inquiries/my");
//         setInquiries(res.data || []);
//       } catch (err) {
//         console.error("Error fetching inquiries:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchInquiries();
//   }, []);
 
//   const toggleExpand = (id) => {
//     setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
//   };
 
//   const handleCancel = async (inquiryId) => {
//     if (window.confirm("Are you sure you want to cancel this inquiry?")) {
//       try {
//         await axiosInstance.put(`/inquiries/${inquiryId}/status`, {
//           status: "CANCELLED",
//         });
//         setInquiries((prev) =>
//           prev.map((inq) =>
//             inq.inquiryId === inquiryId ? { ...inq, status: "CANCELLED" } : inq
//           )
//         );
//         alert("Inquiry cancelled successfully!");
//       } catch (error) {
//         console.error("Error cancelling inquiry:", error);
//         alert("Failed to cancel inquiry.");
//       }
//     }
//   };
 
//   const handleBookFlight = (inquiry) => {
//     if (inquiry.status !== "CONFIRMED") {
//       alert("Only confirmed inquiries can be booked!");
//       return;
//     }
//     navigate(`/book-flight/${inquiry.flightId}?inquiryId=${inquiry.inquiryId}`);
//   };
 
//   if (loading) {
//     return (
//       <>
//         <UserNavbar />
//         <div className="container mt-5 text-center">
//           <div className="spinner-border text-primary" role="status">
//             <span className="visually-hidden">Loading...</span>
//           </div>
//         </div>
//       </>
//     );
//   }
 
//   return (
//     <>
//       <UserNavbar />
//       <div className="container mt-5 pt-4">
//         <h3 className="text-center text-primary fw-bold mb-4">My Inquiries</h3>
 
//         {inquiries.length === 0 ? (
//           <p className="text-center text-muted">
//             You have not made any inquiries yet.
//           </p>
//         ) : (
//           <div className="table-responsive">
//             <table className="table table-hover align-middle text-center shadow-sm">
//               <thead className="table-primary">
//                 <tr>
//                   <th>ID</th>
//                   <th>Booking Type</th>
//                   <th>Departure</th>
//                   <th>Return</th>
//                   <th>Passengers</th>
//                   <th>Status</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {inquiries.map((inq) => (
//                   <React.Fragment key={inq.inquiryId}>
//                     <tr>
//                       <td>{inq.inquiryId}</td>
//                       <td>{inq.bookingOptions || "-"}</td>
//                       <td>{inq.departureDate || "-"}</td>
//                       <td>{inq.returnDate || "-"}</td>
//                       <td>{inq.passengerCount || 0}</td>
//                       <td>
//                         <span
//                           className={`badge ${
//                             inq.status === "CONFIRMED"
//                               ? "bg-success"
//                               : inq.status === "CANCELLED"
//                               ? "bg-danger"
//                               : "bg-warning text-dark"
//                           }`}
//                         >
//                           {inq.status || "-"}
//                         </span>
//                       </td>
//                       <td>
//                         <Button
//                           variant="outline-info"
//                           size="sm"
//                           className="me-2"
//                           onClick={() => toggleExpand(inq.inquiryId)}
//                         >
//                           {expanded[inq.inquiryId] ? "Hide" : "Show"} Details
//                         </Button>
//                         <Button
//                           variant="outline-danger"
//                           size="sm"
//                           className="me-2"
//                           disabled={inq.status === "CANCELLED"}
//                           onClick={() => handleCancel(inq.inquiryId)}
//                         >
//                           Cancel
//                         </Button>
//                         {inq.status === "CONFIRMED" && (
//                           // <Button
//                           //   variant="success"
//                           //   size="sm"
//                           //   onClick={() => handleBookFlight(inq)}
//                           // >
//                           //   Book Flight
//                           // </Button>
//                           <button
//   className="btn btn-sm btn-outline-success"
//   disabled={inq.status !== "CONFIRMED"}
//   onClick={() =>
//     navigate(`/book-flight/${inq.inquiryId}`, { state: { inquiry: inq } })
//   }
// >
//   Book Flight
// </button>
 
//                         )}
//                       </td>
//                     </tr>
 
//                     {/* Expanded Details Row */}
//                     <tr>
//                       <td colSpan="7" className="p-0">
//                         <Collapse in={expanded[inq.inquiryId]}>
//                           <div className="bg-light p-3 text-start border-top">
//                             <div className="row">
//                               <div className="col-md-6">
//                                 <p>
//                                   <strong>Airline:</strong>{" "}
//                                   {inq.airline || "-"}
//                                 </p>
//                                 <p>
//                                   <strong>Route:</strong>{" "}
//                                   {inq.departureLocation && inq.arrivalLocation
//                                     ? `${inq.departureLocation} → ${inq.arrivalLocation}`
//                                     : "-"}
//                                 </p>
//                                 <p>
//                                   <strong>Contact:</strong>{" "}
//                                   {inq.contactNumber || "-"}
//                                 </p>
//                                 <p>
//                                   <strong>Email:</strong> {inq.email || "-"}
//                                 </p>
//                               </div>
//                               <div className="col-md-6">
//                                 <strong>Passengers:</strong>
//                                 <ul className="mb-0">
//                                   {inq.passengers?.length > 0 ? (
//                                     inq.passengers.map((p, idx) => (
//                                       <li key={idx}>
//                                         {p.name} ({p.gender}, {p.age})
//                                       </li>
//                                     ))
//                                   ) : (
//                                     <li>No passengers found</li>
//                                   )}
//                                 </ul>
//                               </div>
//                             </div>
//                           </div>
//                         </Collapse>
//                       </td>
//                     </tr>
//                   </React.Fragment>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </>
//   );
// } 
import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosConfig";
import UserNavbar from "../Components/UserNavbar";
import { useNavigate } from "react-router-dom";
import { Collapse, Button } from "react-bootstrap";
 
export default function MyInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
 
  // Fetch user's inquiries
  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const res = await axiosInstance.get("/inquiries/my");
        setInquiries(res.data || []);
      } catch (err) {
        console.error("Error fetching inquiries:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);
 
  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };
 
  const handleCancel = async (inquiryId) => {
    if (window.confirm("Are you sure you want to cancel this inquiry?")) {
      try {
        await axiosInstance.put(`/inquiries/${inquiryId}/status`, null, {
          params: { status: "CANCELLED" },
        });
        setInquiries((prev) =>
          prev.map((inq) =>
            inq.inquiryId === inquiryId ? { ...inq, status: "CANCELLED" } : inq
          )
        );
        alert("Inquiry cancelled successfully!");
      } catch (error) {
        console.error("Error cancelling inquiry:", error);
        alert("Failed to cancel inquiry.");
      }
    }
  };
 
  if (loading) {
    return (
      <>
        <UserNavbar />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </>
    );
  }
 
  return (
    <>
      <UserNavbar />
      <div className="container mt-5 pt-4">
        <h3 className="text-center text-primary fw-bold mb-4">My Inquiries</h3>
 
        {inquiries.length === 0 ? (
          <p className="text-center text-muted">
            You have not made any inquiries yet.
          </p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle text-center shadow-sm">
              <thead className="table-primary">
                <tr>
                  <th>ID</th>
                  <th>Booking Type</th>
                  <th>Departure</th>
                  <th>Return</th>
                  <th>Passengers</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((inq) => (
                  <React.Fragment key={inq.inquiryId}>
                    <tr>
                      <td>{inq.inquiryId}</td>
                      <td>{inq.bookingOptions || "-"}</td>
                      <td>{inq.departureDate || "-"}</td>
                      <td>{inq.returnDate || "-"}</td>
                      <td>{inq.passengerCount || 0}</td>
                      <td>
                        <span
                          className={`badge ${
                            inq.status === "CONFIRMED"
                              ? "bg-success"
                              : inq.status === "CANCELLED"
                              ? "bg-danger"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {inq.status || "-"}
                        </span>
                      </td>
                      <td>
                        <Button
                          variant="outline-info"
                          size="sm"
                          className="me-2"
                          onClick={() => toggleExpand(inq.inquiryId)}
                        >
                          {expanded[inq.inquiryId] ? "Hide" : "Show"} Details
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          className="me-2"
                          disabled={inq.status === "CANCELLED"}
                          onClick={() => handleCancel(inq.inquiryId)}
                        >
                          Cancel
                        </Button>
                        {inq.status === "CONFIRMED" && (
                          <Button
                            variant="outline-success"
                            size="sm"
                            className="me-2"
                            onClick={() =>
                              navigate(`/book-flight/${inq.inquiryId}`)
                            }
                          >
                            Book Flight
                          </Button>
                        )}
                        <Button
                          variant="outline-primary"
                          size="sm"
                          onClick={() =>
                            navigate(`/edit-inquiry/${inq.inquiryId}`)
                          }
                        >
                          Edit
                        </Button>
                      </td>
                    </tr>
 
                    {/* Expanded Details Row */}
                    <tr>
                      <td colSpan="7" className="p-0">
                        <Collapse in={expanded[inq.inquiryId]}>
                          <div className="bg-light p-3 text-start border-top">
                            <div className="row">
                              <div className="col-md-6">
                                <p>
                                  <strong>Airline:</strong> {inq.airline || "-"}
                                </p>
                                <p>
                                  <strong>Route:</strong>{" "}
                                  {inq.departureLocation && inq.arrivalLocation
                                    ? `${inq.departureLocation} → ${inq.arrivalLocation}`
                                    : "-"}
                                </p>
                                <p>
                                  <strong>Contact:</strong>{" "}
                                  {inq.contactNumber || "-"}
                                </p>
                                <p>
                                  <strong>Email:</strong> {inq.email || "-"}
                                </p>
                              </div>
                              <div className="col-md-6">
                                <strong>Passengers:</strong>
                                <ul className="mb-0">
                                  {inq.passengers?.length > 0 ? (
                                    inq.passengers.map((p, idx) => (
                                      <li key={idx}>
                                        {p.name} ({p.gender}, {p.age})
                                      </li>
                                    ))
                                  ) : (
                                    <li>No passengers found</li>
                                  )}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </Collapse>
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
 
 