import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import CustomerDashboard from "./pages/CustomerDashboard";
import MyBookings from "./pages/MyBookings";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailure from "./pages/PaymentFailure";

import VendorAuth from "./pages/Vendor/VendorAuth";
import VendorDashboard from "./pages/Vendor/VendorDashboard";
import EditVendorProfile from "./pages/Vendor/EditVendorProfile";
import AddService from "./pages/Vendor/AddService";
import EditService from "./pages/Vendor/EditService";
import MyServices from "./pages/Vendor/MyServices";
import BookingRequests from "./pages/Vendor/BookingRequests";

import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageServices from "./pages/Admin/ManageServices";
import ManageBookings from "./pages/Admin/ManageBookings";
import ManageCategories from "./pages/Admin/ManageCategories";

import VendorProfile from "./pages/VendorProfile";

import ProtectedRoute from "./routes/ProtectedRoute";
import VendorProtectedRoute from "./routes/VendorProtectedRoute";
import AdminProtectedRoute from "./routes/AdminProtectedRoute";
import { ToastProvider } from "./context/ToastContext";

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Customer Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/services" element={<Services />} />
          <Route path="/service/:id" element={<ServiceDetails />} />
          <Route path="/service-details" element={<ServiceDetails />} />
          <Route path="/vendor-profile/:id" element={<VendorProfile />} />
          <Route path="/vendor-details/:id" element={<VendorProfile />} />

          {/* Vendor Auth & Routes */}
          <Route path="/vendor/auth" element={<VendorAuth />} />
          <Route path="/vendor/login" element={<VendorAuth />} />
          <Route path="/vendor/register" element={<VendorAuth />} />
          <Route
            path="/vendor/dashboard"
            element={
              <VendorProtectedRoute>
                <VendorDashboard />
              </VendorProtectedRoute>
            }
          />
          <Route
            path="/vendor/edit-profile"
            element={
              <VendorProtectedRoute>
                <EditVendorProfile />
              </VendorProtectedRoute>
            }
          />
          <Route
            path="/vendor/add-service"
            element={
              <VendorProtectedRoute>
                <AddService />
              </VendorProtectedRoute>
            }
          />
          <Route
            path="/vendor/edit-service/:id"
            element={
              <VendorProtectedRoute>
                <EditService />
              </VendorProtectedRoute>
            }
          />
          <Route
            path="/vendor/services"
            element={
              <VendorProtectedRoute>
                <MyServices />
              </VendorProtectedRoute>
            }
          />
          <Route
            path="/vendor/bookings"
            element={
              <VendorProtectedRoute>
                <BookingRequests />
              </VendorProtectedRoute>
            }
          />

          {/* Customer Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <CustomerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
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
            path="/wishlist"
            element={
              <ProtectedRoute>
                <Wishlist />
              </ProtectedRoute>
            }
          />

          {/* Payment Status Routes */}
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-failure" element={<PaymentFailure />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <AdminProtectedRoute>
                <AdminDashboard />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <AdminProtectedRoute>
                <ManageCategories />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <AdminProtectedRoute>
                <ManageUsers />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/services"
            element={
              <AdminProtectedRoute>
                <ManageServices />
              </AdminProtectedRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <AdminProtectedRoute>
                <ManageBookings />
              </AdminProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;