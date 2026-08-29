import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import NotificationDropdown from "../NotificationDropdown";

const Topbar = () => {
  return (
    <div className="bg-white shadow-sm border-b border-gray-100 px-8 py-5 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-black text-gray-900">
          Vendor Control Center
        </h2>
        <p className="text-gray-400 text-xs mt-0.5">
          Manage your services and incoming booking requests.
        </p>
      </div>

      <div className="flex items-center gap-6">
        <NotificationDropdown />

        <Link to="/profile" title="Vendor Profile">
          <FaUserCircle className="text-3xl text-pink-600 hover:text-pink-700 transition" />
        </Link>
      </div>
    </div>
  );
};

export default Topbar;