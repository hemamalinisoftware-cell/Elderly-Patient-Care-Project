import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

export default function CaregiverDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [profile, setProfile] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showReviewsModal, setShowReviewsModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const [bookingsRes, profileRes] = await Promise.allSettled([
        API.get("/bookings/assigned"),
        API.get("/caregivers/profile"),
      ]);

      if (bookingsRes.status === "fulfilled") {
        const rawBookings = bookingsRes.value.data;

        const bookingsArray = Array.isArray(rawBookings)
          ? rawBookings
          : rawBookings?.bookings || rawBookings?.data || [];

        setBookings(bookingsArray);
      }

      if (profileRes.status === "fulfilled") {
        const rawProfile = profileRes.value.data;

        const profData =
          rawProfile?.caregiver || rawProfile?.data || rawProfile;

        setProfile(profData);

        if (profData?._id) {
          try {
            const reviewsRes = await API.get(`/reviews/${profData._id}`);
            const rawReviews = reviewsRes.data;

            const reviewsArray = Array.isArray(rawReviews)
              ? rawReviews
              : rawReviews?.reviews || rawReviews?.data || [];

            setReviews(reviewsArray);
          } catch (error) {
            console.error("Review error:", error);
          }
        }
      }
    } catch (error) {
      console.error("Dashboard error:", error);
    } finally {
      setLoading(false);
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await API.patch(`/bookings/${id}`, { status });

      alert(`Booking status changed to ${status}`);

      // Optimistic UI state update
      setBookings((prevBookings) =>
        prevBookings.map((booking) =>
          booking._id === id ? { ...booking, status } : booking
        )
      );
    } catch (error) {
      alert(
        error.response?.data?.message || "Failed to update booking status."
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    sessionStorage.clear();

    navigate("/", { replace: true });
  };

  const totalCompleted = bookings.filter(
    (b) => b.status === "completed"
  ).length;

  const rating = profile?.rating ?? 0;
  const totalReviews = profile?.totalReviews ?? 0;

  if (loading) {
    return (
      <div className="container fade">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="caregiver-dashboard">
      <div className="caregiver-container">
        {/* HEADER */}
        <div className="dashboard-header">
          <div>
            <h1>Caregiver Dashboard</h1>

            <button
              className="rating-btn"
              onClick={() => setShowReviewsModal(true)}
            >
              ⭐ {rating} / 5 <span>({totalReviews} Reviews)</span>
            </button>
          </div>

          <div className="dashboard-actions">
            <Link to="/earnings" className="action-btn earnings-btn">
              💰 Earnings
            </Link>

            <Link to="/caregiver-care-notes" className="action-btn notes-btn">
              📋 Care Notes
            </Link>

            <Link to="/caregiver-profile" className="action-btn edit-btn">
              ✏️ Edit Profile
            </Link>

            <button onClick={handleLogout} className="action-btn logout-btn">
              Logout
            </button>
          </div>
        </div>

        {/* SUMMARY CARDS */}
        <div className="summary-grid">
          <div className="summary-card">
            <div>
              <p>Completed Jobs</p>
              <h3>{totalCompleted}</h3>
            </div>
            <div className="summary-icon blue">📋</div>
          </div>

          <div className="summary-card">
            <div>
              <p>Total Bookings Assigned</p>
              <h3>{bookings.length}</h3>
            </div>
            <div className="summary-icon purple">🗓️</div>
          </div>
        </div>

        {/* BOOKINGS */}
        <div className="booking-section">
          <h2>Booking Requests</h2>

          {bookings.length === 0 ? (
            <p>No booking requests available.</p>
          ) : (
            <div className="booking-grid">
              {bookings.map((booking) => {
                const bookingDate =
                  booking.date && !isNaN(new Date(booking.date).getTime())
                    ? new Date(booking.date).toLocaleDateString()
                    : "N/A";

                return (
                  <div className="booking-card" key={booking._id}>
                    <div className="booking-top">
                      <span className="service-tag">
                        {booking.serviceId?.name ||
                          booking.serviceType ||
                          "Care Service"}
                      </span>

                      <span className={`status-badge ${booking.status}`}>
                        {booking.status}
                      </span>
                    </div>

                    <div className="booking-details">
                      <p>
                        <b>Patient Name:</b>{" "}
                        {booking.patientId?.name || "N/A"}
                      </p>
                      <p>
                        <b>Age:</b> {booking.patientId?.age || "N/A"}
                      </p>
                      <p>
                        <b>Gender:</b> {booking.patientId?.gender || "N/A"}
                      </p>
                      <p>
                        <b>Medical Conditions:</b>{" "}
                        {booking.patientId?.medicalConditions || "None reported"}
                      </p>
                      <p>
                        <b>Medications:</b>{" "}
                        {booking.patientId?.medications || "None"}
                      </p>
                      <p>
                        <b>Emergency Contact:</b>{" "}
                        {booking.patientId?.emergencyContact || "N/A"}
                      </p>

                      <p>
                        <b>Date:</b> {bookingDate}
                      </p>
                    </div>

                    <div className="booking-actions">
                      <div>
                        {booking.status === "pending" && (
                          <>
                            <button
                              className="accept-btn"
                              onClick={() =>
                                changeStatus(booking._id, "accepted")
                              }
                            >
                              Accept
                            </button>

                            <button
                              className="reject-btn"
                              onClick={() =>
                                changeStatus(booking._id, "rejected")
                              }
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {booking.status === "accepted" && (
                          <button
                            className="complete-btn"
                            onClick={() =>
                              changeStatus(booking._id, "completed")
                            }
                          >
                            Mark Completed
                          </button>
                        )}
                      </div>

                      {booking.status === "completed" && (
                        <Link
                          to="/caregiver-care-notes"
                          className="write-note-btn"
                        >
                          + Write Care Note
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* REVIEWS MODAL */}
      {showReviewsModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowReviewsModal(false)}
        >
          <div
            className="review-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Customer Reviews & Ratings</h3>

            <p>
              Overall Rating: <strong>⭐ {rating} / 5</strong>
            </p>

            {reviews.length === 0 ? (
              <p>No customer reviews received yet.</p>
            ) : (
              reviews.map((rev) => (
                <div className="review-item" key={rev._id}>
                  <div className="review-header">
                    <span>
                      {rev.userId?.name || rev.userName || "Customer"}
                    </span>

                    <strong>⭐ {rev.rating} / 5</strong>
                  </div>

                  <p>
                    {rev.comment ||
                      rev.reviewText ||
                      rev.review ||
                      "No written feedback."}
                  </p>

                  <small>
                    {rev.createdAt
                      ? new Date(rev.createdAt).toLocaleDateString()
                      : "N/A"}
                  </small>
                </div>
              ))
            )}

            <button
              className="close-btn"
              onClick={() => setShowReviewsModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}