import React from "react";
import {
  FaTachometerAlt,
  FaPlusCircle,
  FaBoxOpen,
  FaClipboardList,
  FaChartLine,
  FaUser,
  FaSignOutAlt,
  FaHome,
} from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("vendorToken");
    localStorage.removeItem("vendor");
    localStorage.removeItem("role");
    navigate("/vendor/login");
  };

  const navItems = [
    { label: "Dashboard", path: "/vendor/dashboard", icon: <FaTachometerAlt /> },
    { label: "Add Service", path: "/vendor/add-service", icon: <FaPlusCircle /> },
    { label: "My Services", path: "/vendor/services", icon: <FaBoxOpen /> },
    { label: "Booking Requests", path: "/vendor/bookings", icon: <FaClipboardList /> },
    { label: "Analytics", path: "/vendor/dashboard#analytics", icon: <FaChartLine /> },
    { label: "Profile", path: "/profile", icon: <FaUser /> },
  ];

  return (
    <aside className="w-72 min-h-screen bg-[#1E293B] text-white shadow-xl flex flex-col justify-between shrink-0">
      <div>
        {/* Vendor Logo Header */}
        <div className="p-6 border-b border-gray-700/60">
          <Link to="/vendor/dashboard" className="text-2xl font-black text-pink-500 tracking-tight">
            Vivah Partner
          </Link>
          <p className="text-gray-400 text-xs mt-1 font-medium">Vendor Portal</p>
        </div>

        {/* Sidebar Navigation */}
        <nav className="mt-6 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`flex items-center gap-4 px-6 py-3.5 transition text-sm font-semibold ${
                  isActive
                    ? "bg-pink-600 text-white font-bold"
                    : "text-gray-300 hover:bg-pink-600/30 hover:text-white"
                }`}
              >
                <span className="text-lg text-pink-400">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}

          <Link
            to="/"
            className="flex items-center gap-4 px-6 py-3.5 text-gray-400 hover:bg-gray-800 hover:text-white transition text-sm font-medium pt-4 border-t border-gray-700/40"
          >
            <FaHome className="text-lg" /> Customer Home
          </Link>
        </nav>
      </div>

      {/* Logout Footer Button */}
      <div className="border-t border-gray-700/60">
        <button
          onClick={handleLogout}
          className="flex items-center gap-4 px-6 py-5 hover:bg-rose-600 w-full transition text-sm font-bold text-gray-200 hover:text-white"
        >
          <FaSignOutAlt className="text-lg" />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;