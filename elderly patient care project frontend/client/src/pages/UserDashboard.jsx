import { Link, useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();

  let user = null;

  try {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch (error) {
    console.error("Invalid user data in storage:", error);
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    sessionStorage.clear();

    navigate("/", { replace: true });
  };

  return (
    <div className="container user-dashboard">
      <div className="user-dashboard-header">
        <h1>Welcome, {user?.name || "User"} 👋</h1>
      </div>

      <div className="user-menu-card">
        <h3>User Menu</h3>

        <div className="user-menu">
          <Link to="/services">
            <span>🔍</span> Browse Services
          </Link>

          <Link to="/caregivers">
            <span>👨‍⚕️</span> Find Caregivers
          </Link>

          <Link to="/patients">
            <span>📂</span> Manage Patient Profiles
          </Link>

          <Link to="/book-service">
            <span>📅</span> Book Service
          </Link>

          <Link to="/my-bookings">
            <span>📋</span> My Bookings
          </Link>

          <Link to="/history">
            <span>📜</span> Service History
          </Link>

          <Link to="/reviews">
            <span>⭐</span> Rate Caregiver
          </Link>

          <Link to="/notifications">
            <span>🔔</span> Notifications
          </Link>

          <Link to="/complaint">
            <span>⚠️</span> Create Complaint
          </Link>

          {user?.role === "caregiver" && (
            <Link to="/caregiver-dashboard">
              <span>🩺</span> Caregiver Dashboard
            </Link>
          )}

          {user?.role === "admin" && (
            <Link to="/admin-dashboard">
              <span>🛡️</span> Admin Panel
            </Link>
          )}
        </div>

        <button 
          type="button" 
          className="logout-btn" 
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}