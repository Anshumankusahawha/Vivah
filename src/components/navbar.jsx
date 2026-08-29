import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaUserCircle, FaBars, FaTimes, FaStore, FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { showToast } = useToast();

  const userToken = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // Determine if logged-in customer
  const isCustomerLoggedIn = Boolean(userToken && userRole !== "vendor");

  const handleLogout = () => {
    logout();
    localStorage.clear();
    showToast("Logged out successfully", "info");
    navigate("/");
  };

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-pink-600 via-rose-600 to-purple-700 bg-clip-text text-transparent">
            Vivah<span className="text-amber-500">.</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-7 font-medium text-gray-700">
          <li>
            <Link
              to="/"
              className={`hover:text-pink-600 transition ${
                location.pathname === "/" ? "text-pink-600 font-bold" : ""
              }`}
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/services"
              className={`hover:text-pink-600 transition ${
                location.pathname === "/services" ? "text-pink-600 font-bold" : ""
              }`}
            >
              Services
            </Link>
          </li>

          {/* BEFORE LOGIN: Show "Get Vendor" and "Login" */}
          {!isCustomerLoggedIn ? (
            <>
              <li>
                <Link to="/vendor/auth">
                  <button className="border-2 border-pink-600 text-pink-600 px-4 py-2 rounded-xl font-semibold hover:bg-pink-600 hover:text-white transition shadow-sm flex items-center gap-2 text-sm">
                    <FaStore /> Get Vendor
                  </button>
                </Link>
              </li>

              <li>
                <Link to="/login">
                  <button className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-5 py-2 rounded-xl font-semibold hover:from-pink-700 hover:to-rose-600 transition shadow-md shadow-pink-200 text-sm">
                    Login
                  </button>
                </Link>
              </li>
            </>
          ) : (
            /* AFTER CUSTOMER LOGIN: Show "Dashboard", "Profile Icon", and "Logout" */
            <>
              <li>
                <Link
                  to="/dashboard"
                  className={`hover:text-pink-600 transition flex items-center gap-1.5 font-bold ${
                    location.pathname === "/dashboard" ? "text-pink-600" : "text-gray-800"
                  }`}
                >
                  <FaTachometerAlt className="text-pink-600" /> Dashboard
                </Link>
              </li>

              <li>
                <Link to="/profile" title="My Profile">
                  <FaUserCircle className="text-3xl text-gray-700 hover:text-pink-600 transition cursor-pointer" />
                </Link>
              </li>

              <li>
                <button
                  onClick={handleLogout}
                  className="text-xs font-semibold text-gray-600 hover:text-rose-600 border border-gray-200 px-3.5 py-1.5 rounded-lg hover:border-rose-300 transition flex items-center gap-1.5"
                >
                  <FaSignOutAlt /> Logout
                </button>
              </li>
            </>
          )}
        </ul>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-2xl text-gray-700 focus:outline-none p-1"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4 shadow-xl">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-800 font-medium py-1"
          >
            Home
          </Link>
          <Link
            to="/services"
            onClick={() => setMobileMenuOpen(false)}
            className="text-gray-800 font-medium py-1"
          >
            Services
          </Link>

          {!isCustomerLoggedIn ? (
            <>
              <Link
                to="/vendor/auth"
                onClick={() => setMobileMenuOpen(false)}
                className="text-pink-600 font-bold py-1 flex items-center gap-2"
              >
                <FaStore /> Get Vendor
              </Link>
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="pt-2 border-t border-gray-100"
              >
                <button className="w-full bg-pink-600 text-white py-2.5 rounded-xl font-semibold text-sm">
                  Login
                </button>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="text-pink-600 font-bold py-1 flex items-center gap-2"
              >
                <FaTachometerAlt /> Customer Dashboard
              </Link>
              <Link
                to="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-800 font-bold py-1 flex items-center gap-2"
              >
                <FaUserCircle className="text-xl text-pink-600" /> Profile
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-rose-600 font-bold py-2 border-t border-gray-100 text-left flex items-center gap-2 text-sm"
              >
                <FaSignOutAlt /> Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;