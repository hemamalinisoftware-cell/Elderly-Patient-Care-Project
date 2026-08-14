import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// PUBLIC
import Login from "./pages/Login";

// USER
import UserDashboard from "./pages/UserDashboard";
import Services from "./pages/Services";
import Caregivers from "./pages/Caregivers";
import Patients from "./pages/Patients";
import MyBookings from "./pages/MyBookings";
import ServiceHistory from "./pages/ServiceHistory";
import BookService from "./pages/BookService";
import Notifications from "./pages/Notifications";
import Reviews from "./pages/Reviews";
import CreateComplaint from "./pages/CreateComplaint";
import PaymentPage from "./pages/PaymentPage";

// CAREGIVER
import CaregiverDashboard from "./pages/CaregiverDashboard";
import CaregiverProfile from "./pages/CaregiverProfile";
import CareNotes from "./pages/CareNotes";
import Earnings from "./pages/Earnings";

// ADMIN
import AdminDashboard from "./pages/AdminDashboard";
import AdminServices from "./pages/AdminServices";
import AdminPayments from "./pages/AdminPayments";

// PROTECTED ROUTE
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      {/* Global Header */}
      <header className="platform-header">
        <h1>Elderly Nursing & Healthcare Assistance Platform</h1>
      </header>

      <Routes>
        {/* =====================
            PUBLIC
        ===================== */}
        <Route path="/" element={<Login />} />

        {/* =====================
            USER
        ===================== */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/services"
          element={
            <ProtectedRoute>
              <Services />
            </ProtectedRoute>
          }
        />

        <Route
          path="/caregivers"
          element={
            <ProtectedRoute>
              <Caregivers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patients"
          element={
            <ProtectedRoute>
              <Patients />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book"
          element={
            <ProtectedRoute>
              <BookService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book-service"
          element={
            <ProtectedRoute>
              <BookService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/book/:caregiverId"
          element={
            <ProtectedRoute>
              <BookService />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/payment/:id"
          element={
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <ServiceHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reviews"
          element={
            <ProtectedRoute>
              <Reviews />
            </ProtectedRoute>
          }
        />

        <Route
          path="/complaint"
          element={
            <ProtectedRoute>
              <CreateComplaint />
            </ProtectedRoute>
          }
        />

        {/* =====================
            CAREGIVER
        ===================== */}
        <Route
          path="/caregiver-dashboard"
          element={
            <ProtectedRoute role="caregiver">
              <CaregiverDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/caregiver-profile"
          element={
            <ProtectedRoute role="caregiver">
              <CaregiverProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/caregiver-care-notes"
          element={
            <ProtectedRoute role="caregiver">
              <CareNotes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/earnings"
          element={
            <ProtectedRoute role="caregiver">
              <Earnings />
            </ProtectedRoute>
          }
        />

        {/* =====================
            ADMIN
        ===================== */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-services"
          element={
            <ProtectedRoute role="admin">
              <AdminServices />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin-payments"
          element={
            <ProtectedRoute role="admin">
              <AdminPayments />
            </ProtectedRoute>
          }
        />

        {/* =====================
            404
        ===================== */}
        <Route
          path="*"
          element={
            <div className="container">
              <h2>404 - Page Not Found</h2>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;