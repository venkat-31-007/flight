// import React, { useEffect, useState } from "react";
// import axiosInstance from "../api/axiosConfig";
// import UserNavbar from "../Components/UserNavbar";
// import { Modal, Button } from "react-bootstrap";
 
// export default function MyBookings() {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [selectedBooking, setSelectedBooking] = useState(null);
//   const [showModal, setShowModal] = useState(false);
 
//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         const res = await axiosInstance.get("/bookings/my");
//         setBookings(res.data || []);
//       } catch (error) {
//         console.error("Error fetching bookings:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBookings();
//   }, []);
 
//   const handleView = (booking) => {
//     setSelectedBooking(booking);
//     setShowModal(true);
//   };
 
//   const handleCancelBooking = async (bookingId) => {
//     if (window.confirm("Are you sure you want to cancel this booking?")) {
//       try {
//         await axiosInstance.delete(`/bookings/${bookingId}`);
//         setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
//         alert("Booking cancelled successfully!");
//       } catch (error) {
//         console.error("Error cancelling booking:", error);
//         alert("Failed to cancel booking.");
//       }
//     }
//   };
 
//   if (loading) {
//     return (
//       <>
//         <UserNavbar />
//         <div className="text-center mt-5">
//           <div className="spinner-border text-primary" role="status"></div>
//         </div>
//       </>
//     );
//   }
 
//   return (
//     <>
//       <UserNavbar />
//       <div className="container mt-5 pt-4">
//         <h3 className="text-center text-primary fw-bold mb-4">My Bookings</h3>
 
//         {bookings.length === 0 ? (
//           <p className="text-center text-muted">
//             You have not made any bookings yet.
//           </p>
//         ) : (
//           <div className="table-responsive">
//             <table className="table table-hover align-middle text-center shadow-sm">
//               <thead className="table-primary">
//                 <tr>
//                   <th>ID</th>
//                   <th>Airline</th>
//                   <th>Flight ID</th>
//                   <th>Total Passengers</th>
//                   <th>Total Fare (₹)</th>
//                   <th>Booking Date</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {bookings.map((b) => (
//                   <tr key={b.bookingId}>
//                     <td>{b.bookingId}</td>
//                     <td>{b.airline || "-"}</td>
//                     <td>{b.flightId}</td>
//                     <td>{b.totalPassengers}</td>
//                     <td>{b.totalFare?.toFixed(2)}</td>
//                     <td>{b.bookingDate}</td>
//                     <td>
//                       <button
//                         className="btn btn-sm btn-outline-primary me-2"
//                         onClick={() => handleView(b)}
//                       >
//                         View
//                       </button>
//                       <button
//                         className="btn btn-sm btn-outline-danger"
//                         onClick={() => handleCancelBooking(b.bookingId)}
//                       >
//                         Cancel
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
 
//       {/* Booking Details Modal */}
//       <Modal show={showModal} onHide={() => setShowModal(false)} centered>
//         <Modal.Header closeButton>
//           <Modal.Title>Booking Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           {selectedBooking ? (
//             <>
//               <p>
//                 <strong>Booking ID:</strong> {selectedBooking.bookingId}
//               </p>
//               <p>
//                 <strong>Flight ID:</strong> {selectedBooking.flightId}
//               </p>
//               <p>
//                 <strong>Total Passengers:</strong>{" "}
//                 {selectedBooking.totalPassengers}
//               </p>
//               <p>
//                 <strong>Total Fare:</strong> ₹{selectedBooking.totalFare}
//               </p>
//               <p>
//                 <strong>Booking Date:</strong> {selectedBooking.bookingDate}
//               </p>
//               <hr />
//               <strong>Passenger List:</strong>
//               <ul>
//                 {selectedBooking.passengers?.length > 0 ? (
//                   selectedBooking.passengers.map((p, i) => (
//                     <li key={i}>
//                       {p.name} ({p.gender}, {p.age})
//                     </li>
//                   ))
//                 ) : (
//                   <li>No passenger data</li>
//                 )}
//               </ul>
//             </>
//           ) : (
//             <p>No details available.</p>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowModal(false)}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }
 // src/pages/MyBookings.jsx
import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosConfig";
import UserNavbar from "../Components/UserNavbar";
import { Modal, Button } from "react-bootstrap";
 
export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");
 
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axiosInstance.get("/bookings/my");
        // handle if backend returns array or object
        setBookings(Array.isArray(res.data) ? res.data : (res.data?.content || []));
      } catch (err) {
        console.error("Error fetching bookings:", err);
        const serverData = err?.response?.data;
        setError(
          serverData?.message ||
            (typeof serverData === "string" ? serverData : serverData ? JSON.stringify(serverData) : err.message) ||
            "Failed to load bookings."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);
 
  const handleView = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };
 
  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      await axiosInstance.delete(`/bookings/${bookingId}`);
      setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
      alert("Booking cancelled successfully.");
    } catch (err) {
      console.error("Error cancelling booking:", err);
      alert(err?.response?.data?.message || err.message || "Failed to cancel booking.");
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
 
  return (
    <>
      <UserNavbar />
      <div className="container mt-5 pt-4">
        <h3 className="text-center text-primary fw-bold mb-4">My Bookings</h3>
 
        {error && <div className="alert alert-danger">{error}</div>}
 
        {bookings.length === 0 ? (
          <p className="text-center text-muted">You have not made any bookings yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle text-center shadow-sm">
              <thead className="table-primary">
                <tr>
                  <th>ID</th>
                  <th>Airline</th>
                  <th>Route</th>
                  <th>Total Passengers</th>
                  <th>Total Fare (₹)</th>
                  <th>Booking Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.bookingId}>
                    <td>{b.bookingId}</td>
                    <td>{b.airline || b.flight?.airline || "-"}</td>
                    <td>
                      {(b.flight?.departureLocation || b.departureLocation) &&
                      (b.flight?.arrivalLocation || b.arrivalLocation)
                        ? `${b.flight?.departureLocation || b.departureLocation} → ${b.flight?.arrivalLocation || b.arrivalLocation}`
                        : b.flightId || "-"}
                    </td>
                    <td>{b.totalPassengers ?? b.passengers?.length ?? 0}</td>
                    <td>
                      {typeof b.totalFare === "number"
                        ? b.totalFare.toFixed(2)
                        : b.totalFare ?? "-"}
                    </td>
                    <td>{b.bookingDate ?? "-"}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleView(b)}>
                        View
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleCancelBooking(b.bookingId)}>
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
 
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Booking Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedBooking ? (
            <>
              <p><strong>Booking ID:</strong> {selectedBooking.bookingId}</p>
              <p><strong>Flight ID:</strong> {selectedBooking.flightId}</p>
              <p><strong>Total Passengers:</strong> {selectedBooking.totalPassengers ?? selectedBooking.passengers?.length ?? 0}</p>
              <p><strong>Total Fare:</strong> ₹{selectedBooking.totalFare ?? "-"}</p>
              <p><strong>Booking Date:</strong> {selectedBooking.bookingDate ?? "-"}</p>
              <hr />
              <strong>Passenger List:</strong>
              <ul>
                {selectedBooking.passengers?.length > 0 ? (
                  selectedBooking.passengers.map((p, i) => (
                    <li key={i}>
                      {p.name || "Unnamed"} ({p.gender || "N/A"}, {p.age ?? "-"})
                    </li>
                  ))
                ) : (
                  <li>No passenger data</li>
                )}
              </ul>
            </>
          ) : (
            <p>No details available.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
 
 
 
 