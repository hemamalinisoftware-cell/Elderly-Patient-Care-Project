import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [caregivers, setCaregivers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [careNotes, setCareNotes] = useState([]);
  const [patients, setPatients] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCaregiverReviews, setSelectedCaregiverReviews] = useState([]);
  const [selectedCaregiverName, setSelectedCaregiverName] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Currency Formatter for INR
  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");

    sessionStorage.clear();
    navigate("/", { replace: true });
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [
        usersRes,
        caregiversRes,
        complaintsRes,
        careNotesRes,
        patientsRes,
        paymentsRes,
      ] = await Promise.allSettled([
        API.get("/admin/users"),
        API.get("/caregivers/admin/all"),
        API.get("/complaints"),
        API.get("/admin/care-notes"),
        API.get("/admin/patients"),
        API.get("/admin/payments"),
      ]);

      const extractArray = (res, key) => {
        if (!res || res.status !== "fulfilled" || !res.value) return [];

        const data = res.value.data;

        if (Array.isArray(data)) return data;
        if (data && Array.isArray(data[key])) return data[key];
        if (data && Array.isArray(data.data)) return data.data;

        return [];
      };

      setUsers(extractArray(usersRes, "users"));
      setCaregivers(extractArray(caregiversRes, "caregivers"));
      setComplaints(extractArray(complaintsRes, "complaints"));
      setCareNotes(extractArray(careNotesRes, "careNotes"));
      setPatients(extractArray(patientsRes, "patients"));
      setPayments(extractArray(paymentsRes, "payments"));
    } catch (error) {
      console.error(
        "Dashboard load error:",
        error?.response?.data || error?.message
      );
    } finally {
      setLoading(false);
    }
  };

  const releaseCaregiverPayout = async (paymentId) => {
    if (
      !window.confirm(
        "Are you sure you want to release payout to the caregiver?"
      )
    )
      return;

    try {
      await API.patch(`/admin/payments/release/${paymentId}`);
      alert("Payout successfully released to Caregiver!");
      loadDashboard();
    } catch (error) {
      alert(
        error?.response?.data?.message || "Failed to release payout."
      );
    }
  };

  const verifyCaregiver = async (id) => {
    try {
      await API.patch(`/caregivers/verify/${id}`);
      alert("Caregiver Verified");

      setCaregivers((prev) =>
        prev.map((c) => (c._id === id ? { ...c, verified: true } : c))
      );
    } catch (error) {
      console.error("Caregiver verification error:", error);
      alert("Failed to verify caregiver.");
    }
  };

  const updateComplaint = async (id, status) => {
    try {
      await API.patch(`/complaints/${id}`, { status });

      setComplaints((prev) =>
        prev.map((c) => (c._id === id ? { ...c, status } : c))
      );
    } catch (error) {
      console.error("Error updating complaint status:", error);
      alert("Failed to update complaint status.");
    }
  };

  const fetchCaregiverReviews = async (caregiver) => {
    try {
      const caregiverId = caregiver._id;

      const response = await API.get(`/reviews/${caregiverId}`);

      let reviews = [];

      if (Array.isArray(response.data)) {
        reviews = response.data;
      } else if (response.data?.reviews) {
        reviews = response.data.reviews;
      } else if (response.data?.data) {
        reviews = response.data.data;
      }

      setSelectedCaregiverReviews(reviews);

      setSelectedCaregiverName(
        caregiver.name ||
        caregiver.userId?.name ||
        "Caregiver"
      );

      setShowModal(true);
    } catch (error) {
      console.error(
        "Fetching reviews failed:",
        error.response?.data || error.message
      );

      setSelectedCaregiverReviews([]);

      setSelectedCaregiverName(
        caregiver.name ||
        caregiver.userId?.name ||
        "Caregiver"
      );

      setShowModal(true);
    }
  };

  if (loading) {
    return (
      <div className="container fade admin-dashboard">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  const totalRevenue = payments.reduce(
    (acc, p) => acc + Number(p.totalAmount || 0),
    0
  );

  const pendingPayouts = payments.filter(
    (p) => p.adminPayoutStatus === "held_in_escrow"
  ).length;

  return (
    <div className="container fade admin-dashboard">
      <header
        className="header"
        style={{
          marginBottom: "25px",
          borderRadius: "16px",
        }}
      >
        <div className="logo">Admin Dashboard</div>

        <div className="nav">
          <button
            className="success"
            onClick={() => navigate("/admin-services")}
          >
            Manage Services
          </button>

          <button className="danger" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      {/* Analytics Summary Cards */}
      <div className="grid">
        <div className="stat-card">
          <p style={{ fontWeight: 700, textTransform: "uppercase" }}>
            Total Users
          </p>
          <h2>{users.length}</h2>
        </div>

        <div
          className="stat-card"
          style={{
            borderLeftColor: "var(--success)",
          }}
        >
          <p style={{ fontWeight: 700, textTransform: "uppercase" }}>
            Total Revenue
          </p>
          <h2>{formatINR(totalRevenue)}</h2>
        </div>

        <div
          className="stat-card"
          style={{
            borderLeftColor: "var(--warning)",
          }}
        >
          <p style={{ fontWeight: 700, textTransform: "uppercase" }}>
            Pending Caregiver Payouts
          </p>
          <h2>{pendingPayouts}</h2>
        </div>

        <div
          className="stat-card"
          style={{
            borderLeftColor: "var(--danger)",
          }}
        >
          <p style={{ fontWeight: 700, textTransform: "uppercase" }}>
            Total Complaints
          </p>
          <h2>{complaints.length}</h2>
        </div>
      </div>

      {/* Payment Management */}
      <h2 style={{ marginTop: "40px" }}>
        Payment & Caregiver Payout Management
      </h2>

      {payments.length === 0 ? (
        <p>No transactions recorded yet.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Patient</th>
                <th>Caregiver</th>
                <th>Total Paid</th>
                <th>Caregiver Fee</th>
                <th>Work Status</th>
                <th>Payout Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((p) => (
                <tr key={p._id}>
                  <td>
                    <b>
                      #
                      {p.bookingId
                        ? String(p.bookingId).slice(-6)
                        : String(p._id).slice(-6)}
                    </b>
                  </td>

                  <td>{p.patientId?.name || "Patient"}</td>

                  <td>
                    {p.caregiverId?.name ||
                      p.caregiverId?.userId?.name ||
                      "Caregiver"}
                  </td>

                  <td>
                    <b>{formatINR(p.totalAmount)}</b>
                  </td>

                  <td>{formatINR(p.caregiverPayout)}</td>

                  <td>
                    <span
                      className={`badge ${
                        p.workStatus === "completed" ? "success" : "danger"
                      }`}
                    >
                      {p.workStatus === "completed"
                        ? "Completed"
                        : "In Progress"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`badge ${
                        p.adminPayoutStatus === "released"
                          ? "success"
                          : "danger"
                      }`}
                    >
                      {p.adminPayoutStatus === "released"
                        ? "Released"
                        : "Held in Escrow"}
                    </span>
                  </td>

                  <td>
                    {p.adminPayoutStatus === "held_in_escrow" ? (
                      <button
                        className="success"
                        disabled={p.workStatus !== "completed"}
                        onClick={() => releaseCaregiverPayout(p._id)}
                        style={{
                          opacity: p.workStatus !== "completed" ? 0.5 : 1,
                        }}
                      >
                        Release Payout
                      </button>
                    ) : (
                      <small style={{ color: "var(--muted)" }}>
                        {p.payoutDate
                          ? `Paid on ${new Date(
                              p.payoutDate
                            ).toLocaleDateString()}`
                          : "Released"}
                      </small>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Registered Patients */}
      <h2 style={{ marginTop: "40px" }}>Registered Patients Details</h2>

      {patients.length === 0 ? (
        <p>No registered patients found.</p>
      ) : (
        <div className="grid">
          {patients.map((patient) => (
            <div className="card" key={patient._id}>
              <h3>{patient.name || patient.userId?.name || "N/A"}</h3>

              <p>
                <b>Age / Gender:</b> {patient.age || "N/A"} /{" "}
                {patient.gender || "N/A"}
              </p>

              <p style={{ color: "var(--danger)" }}>
                <b>Medical Conditions:</b>{" "}
                {patient.medicalConditions || "None"}
              </p>

              <p>
                <b>Medications:</b> {patient.medications || "None"}
              </p>

              <p>
                <b>Emergency Contact:</b> {patient.emergencyContact || "N/A"}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* System Users */}
      <h2 style={{ marginTop: "40px" }}>System Users</h2>

      {users.length === 0 ? (
        <p>No system users found.</p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td>
                    <b>{user.name}</b>
                  </td>

                  <td>{user.email}</td>

                  <td>
                    <span
                      className={`badge ${
                        user.role === "admin" ? "danger" : "success"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Caregivers */}
      <h2 style={{ marginTop: "40px" }}>Caregivers</h2>

      {caregivers.length === 0 ? (
        <p>No caregivers found.</p>
      ) : (
        <div className="grid">
          {caregivers.map((caregiver) => (
            <div className="card" key={caregiver._id}>
              <h3>
                {caregiver.name || caregiver.userId?.name || "Caregiver"}
              </h3>

              <p>
                <b>Email:</b>{" "}
                {caregiver.userId?.email || caregiver.email || "No Email"}
              </p>

              <p>
                <b>Rating:</b> ⭐ {caregiver.rating || 0}/5 (
                {caregiver.totalReviews || 0} reviews)
              </p>

              <p>
                <b>Specialization:</b>{" "}
                {Array.isArray(caregiver.specialization)
                  ? caregiver.specialization.join(", ")
                  : caregiver.specialization || "N/A"}
              </p>

              <p>
                <b>Qualification:</b>{" "}
                {Array.isArray(caregiver.qualification)
                  ? caregiver.qualification.join(", ")
                  : caregiver.qualification || "N/A"}
              </p>

              <p>
                <b>Experience:</b> {caregiver.experience || 0} years
              </p>

              <p>
                <b>Status:</b>{" "}
                <span
                  className={`badge ${
                    caregiver.verified ? "success" : "danger"
                  }`}
                >
                  {caregiver.verified ? "Verified" : "Pending"}
                </span>
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "15px",
                  flexWrap: "wrap",
                }}
              >
                {!caregiver.verified && (
                  <button
                    className="success"
                    onClick={() => verifyCaregiver(caregiver._id)}
                  >
                    Verify
                  </button>
                )}

                <button
                  style={{
                    background: "#64748b",
                    color: "#fff",
                  }}
                  onClick={() => fetchCaregiverReviews(caregiver)}
                >
                  View Reviews
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Complaints */}
      <h2 style={{ marginTop: "40px" }}>Complaints & Disputes</h2>

      {complaints.length === 0 ? (
        <p>No complaints found.</p>
      ) : (
        complaints.map((c) => (
          <div
            className="card"
            key={c._id}
            style={{
              borderLeft: "5px solid var(--warning)",
              marginBottom: "15px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <h3>Reason: {c.reason}</h3>

              <span
                className={`badge ${
                  c.status === "resolved" ? "success" : "danger"
                }`}
              >
                {c.status}
              </span>
            </div>

            <p>{c.description || c.details}</p>

            <label style={{ display: "block", marginTop: "10px" }}>
              Update Status:
            </label>

            <select
              value={c.status}
              onChange={(e) => updateComplaint(c._id, e.target.value)}
            >
              <option value="open">Open</option>
              <option value="in_review">In Review</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        ))
      )}

      {/* Care Notes */}
      <h2 style={{ marginTop: "40px" }}>Care Notes & Observations</h2>

      {careNotes.length === 0 ? (
        <p>No Care Notes Found.</p>
      ) : (
        careNotes.map((note) => (
          <div className="card" key={note._id} style={{ marginBottom: "15px" }}>
            <p>
              <b>Caregiver:</b>{" "}
              {note.caregiverId?.name || note.caregiverName || "N/A"}
            </p>

            <p>
              <b>Booking ID:</b>{" "}
              {note.bookingId?._id || note.bookingId || "N/A"}
            </p>

            <div
              style={{
                background: "#f1f5f9",
                padding: "15px",
                borderRadius: "12px",
                margin: "15px 0",
              }}
            >
              <p>
                <b>Patient Name:</b>{" "}
                {note.patientId?.name || note.patientName || "N/A"}
              </p>

              <p>
                <b>Medical Conditions:</b>{" "}
                {note.medicalConditions || "None"}
              </p>

              <p>
                <b>Medications:</b> {note.medications || "None"}
              </p>
            </div>

            <p>
              <b>Notes:</b>
            </p>
            <p>{note.notes || note.note || "N/A"}</p>

            <p style={{ marginTop: "10px" }}>
              <b>Health Observations:</b>
            </p>
            <p>{note.healthObservations || note.observations || "N/A"}</p>
          </div>
        ))
      )}

      {/* Reviews Modal */}
      {showModal && (
        <div
          className="modal-overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="modal-content"
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "16px",
              maxWidth: "500px",
              width: "90%",
              maxHeight: "80vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Reviews for {selectedCaregiverName}</h3>

            {selectedCaregiverReviews.length === 0 ? (
              <p style={{ margin: "20px 0" }}>No reviews submitted yet.</p>
            ) : (
              selectedCaregiverReviews.map((rev, index) => (
                <div
                  key={rev._id || index}
                  style={{
                    borderBottom: "1px solid #e2e8f0",
                    padding: "12px 0",
                  }}
                >
                  <p>
                    <b>⭐ {rev.rating || 0}/5</b>
                  </p>

                  <p>
                    {rev.comment ||
                      rev.review ||
                      rev.reviewText ||
                      "No comment provided."}
                  </p>

                  <p>
                    <b>Patient:</b>{" "}
                    {rev.patientId?.name ||
                      rev.patient?.name ||
                      rev.userId?.name ||
                      "Anonymous"}
                  </p>

                  {rev.userId?.email && (
                    <p>
                      <b>Email:</b> {rev.userId.email}
                    </p>
                  )}
                </div>
              ))
            )}

            <button
              className="danger"
              style={{ marginTop: "15px" }}
              onClick={() => setShowModal(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}