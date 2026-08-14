import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const storedUser = localStorage.getItem("user");
  const storedToken = localStorage.getItem("token");
  let user = null;

  try {
    user = storedUser ? JSON.parse(storedUser) : null;
  } catch (err) {
    console.error("Failed to parse user from localStorage:", err);
    user = null;
  }

  // Check if valid authentication exists (token in object or standalone)
  const isAuthenticated = Boolean(user?.token || storedToken || user);

  // 1. Not logged in -> Redirect to Login
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // 2. Role mismatch -> Redirect to user's proper landing page
  if (role && user?.role && user.role !== role) {
    if (user.role === "caregiver") {
      return <Navigate to="/caregiver-dashboard" replace />;
    }
    if (user.role === "admin") {
      return <Navigate to="/admin-dashboard" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}