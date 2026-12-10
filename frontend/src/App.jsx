
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import Jobs from "./pages/Jobs";
import CreateJob from "./pages/CreateJob";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import MyApplications from "./pages/MyApplications";

// Admin pages
import AdminDashboard from "./pages/AdminDashboard";
import ManageJobs from "./pages/ManageJobs";

// Job details page
import JobDetails from "./pages/JobDetails";
import EditJob from "./pages/EditJob";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Normal user and admin job browsing */}
        <Route
          path="/jobs"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <Jobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/jobs/:id"
          element={
            <ProtectedRoute allowedRoles={["user", "admin"]}>
              <JobDetails />
            </ProtectedRoute>
          }
        />

        {/* User profile */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* User application tracking */}
        <Route
          path="/my-applications"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <MyApplications />
            </ProtectedRoute>
          }
        />

        {/* Admin dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin job management */}
        <Route
          path="/admin-jobs"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ManageJobs />
            </ProtectedRoute>
          }
        />

        {/* Admin create job */}
        <Route
          path="/create-job"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <CreateJob />
            </ProtectedRoute>
          }
        />

        {/* Admin edit job */}
        <Route
          path="/admin-jobs/:id/edit"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <EditJob />
            </ProtectedRoute>
          }
        />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
