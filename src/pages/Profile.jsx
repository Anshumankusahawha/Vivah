import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserEdit, FaLock, FaSignOutAlt, FaBookmark, FaCheckCircle, FaClock, FaTimesCircle, FaMapMarkerAlt, FaEnvelope, FaPhone, FaTimes, FaSave } from "react-icons/fa";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import axios from "axios";
import { useToast } from "../context/ToastContext";

const Profile = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [profileData, setProfileData] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, accepted: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);

  // Edit Profile Modal State
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", phone: "", city: "" });
  const [savingProfile, setSavingProfile] = useState(false);

  const token = localStorage.getItem("token") || localStorage.getItem("vendorToken");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedVendor = localStorage.getItem("vendor");

    if (savedUser) {
      const u = JSON.parse(savedUser);
      setProfileData(u);
      setEditForm({ name: u.name || "", phone: u.phone || "", city: u.city || "" });
    } else if (savedVendor) {
      const v = JSON.parse(savedVendor);
      setProfileData(v);
      setEditForm({ name: v.name || "", phone: v.phone || "", city: v.city || "" });
    }
  }, []);

  useEffect(() => {
    fetchBookingsData();
  }, [token]);

  const fetchBookingsData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const role = localStorage.getItem("role");
      const endpoint = role === "vendor"
        ? "http://localhost:5000/api/bookings/vendor"
        : "http://localhost:5000/api/bookings/my-bookings";

      const res = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        const fetchedBookings = res.data.bookings || [];
        setBookings(fetchedBookings);
        setStats({
          total: fetchedBookings.length,
          pending: fetchedBookings.filter((b) => b.status === "Pending").length,
          accepted: fetchedBookings.filter((b) => b.status === "Accepted").length,
          rejected: fetchedBookings.filter((b) => b.status === "Rejected").length,
        });
      }
    } catch (err) {
      console.error("Fetch profile stats error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    showToast("Logged out successfully", "info");
    navigate("/login");
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setSavingProfile(true);

    const updated = { ...profileData, ...editForm };
    setProfileData(updated);

    if (profileData.role === "vendor") {
      localStorage.setItem("vendor", JSON.stringify(updated));
    } else {
      localStorage.setItem("user", JSON.stringify(updated));
    }

    setTimeout(() => {
      setSavingProfile(false);
      setEditModalOpen(false);
      showToast("Profile information updated!", "success");
    }, 500);
  };

  if (!profileData) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <Navbar />
        <div className="text-center py-20 text-xl font-medium text-gray-500">
          Loading User Profile...
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header Title */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Customer Profile & Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your account information and track booking history.</p>
          </div>

          <button
            onClick={() => setEditModalOpen(true)}
            className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition flex items-center gap-2 shadow-md shadow-pink-200"
          >
            <FaUserEdit /> Edit Profile
          </button>
        </div>

        {/* User Info & Stats Overview */}
        <div className="grid lg:grid-cols-3 gap-8 mb-10">
          {/* User Information Left Card */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className="text-center">
              <div className="w-28 h-28 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-black text-4xl flex items-center justify-center mx-auto shadow-md border-4 border-white">
                {profileData.name ? profileData.name.charAt(0).toUpperCase() : "U"}
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900 mt-4">
                {profileData.name}
              </h2>

              <span className="inline-block mt-1 bg-pink-50 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {profileData.role || "Customer"}
              </span>

              <div className="mt-6 space-y-3 text-sm text-gray-600 text-left bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <p className="flex items-center gap-2">
                  <FaEnvelope className="text-gray-400 shrink-0" />
                  <span className="truncate">{profileData.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <FaPhone className="text-gray-400 shrink-0" />
                  <span>{profileData.phone || "No Phone Provided"}</span>
                </p>
                <p className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-pink-500 shrink-0" />
                  <span>{profileData.city || "No Location Specified"}</span>
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="mt-6 w-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition text-sm"
            >
              <FaSignOutAlt /> Logout Account
            </button>
          </div>

          {/* Right Section: Clickable Interactive Statistics Grid */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-bold text-gray-900">Booking Summary Overview</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Clickable Stat Card 1: Total Bookings */}
              <div
                onClick={() => navigate("/my-bookings")}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer group flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Total Bookings</span>
                  <span className="text-3xl font-black text-gray-900 mt-1 block">{stats.total}</span>
                  <span className="text-xs font-semibold text-pink-600 mt-2 block group-hover:underline">
                    View All Bookings →
                  </span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center text-2xl group-hover:scale-110 transition">
                  <FaBookmark />
                </div>
              </div>

              {/* Clickable Stat Card 2: Pending Bookings */}
              <div
                onClick={() => navigate("/my-bookings?status=Pending")}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer group flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Pending Bookings</span>
                  <span className="text-3xl font-black text-amber-600 mt-1 block">{stats.pending}</span>
                  <span className="text-xs font-semibold text-amber-600 mt-2 block group-hover:underline">
                    Filter Pending →
                  </span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-2xl group-hover:scale-110 transition">
                  <FaClock />
                </div>
              </div>

              {/* Clickable Stat Card 3: Accepted Bookings */}
              <div
                onClick={() => navigate("/my-bookings?status=Accepted")}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer group flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Accepted Bookings</span>
                  <span className="text-3xl font-black text-emerald-600 mt-1 block">{stats.accepted}</span>
                  <span className="text-xs font-semibold text-emerald-600 mt-2 block group-hover:underline">
                    Filter Accepted →
                  </span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-2xl group-hover:scale-110 transition">
                  <FaCheckCircle />
                </div>
              </div>

              {/* Clickable Stat Card 4: Rejected Bookings */}
              <div
                onClick={() => navigate("/my-bookings?status=Rejected")}
                className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer group flex items-center justify-between"
              >
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Rejected Bookings</span>
                  <span className="text-3xl font-black text-rose-600 mt-1 block">{stats.rejected}</span>
                  <span className="text-xs font-semibold text-rose-600 mt-2 block group-hover:underline">
                    Filter Rejected →
                  </span>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center text-2xl group-hover:scale-110 transition">
                  <FaTimesCircle />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking History Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">Recent Booking History</h2>
              <p className="text-gray-500 text-xs mt-0.5">Quick snapshot of your latest event bookings</p>
            </div>
            <Link
              to="/my-bookings"
              className="text-pink-600 hover:text-pink-700 text-sm font-bold hover:underline"
            >
              Full Booking Page →
            </Link>
          </div>

          {loading ? (
            <div className="py-8 text-center text-gray-400 text-sm">Loading history...</div>
          ) : bookings.length === 0 ? (
            <div className="py-8 text-center text-gray-400 text-sm">No booking history available.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="p-3">Service</th>
                    <th className="p-3">Vendor</th>
                    <th className="p-3">Event Date</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {bookings.slice(0, 5).map((b) => (
                    <tr key={b._id} className="hover:bg-gray-50/50 transition">
                      <td className="p-3 font-bold text-gray-900">{b.service?.title || "Service"}</td>
                      <td className="p-3 text-gray-600">{b.vendor?.name || "Vendor"}</td>
                      <td className="p-3 text-gray-500 text-xs">{new Date(b.eventDate).toLocaleDateString()}</td>
                      <td className="p-3 font-extrabold text-pink-600">₹{Number(b.service?.price || 0).toLocaleString("en-IN")}</td>
                      <td className="p-3 text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          b.status === "Accepted"
                            ? "bg-emerald-100 text-emerald-700"
                            : b.status === "Pending"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-rose-100 text-rose-700"
                        }`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100">
            <button
              onClick={() => setEditModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition"
            >
              <FaTimes className="text-lg" />
            </button>

            <h3 className="text-xl font-extrabold text-gray-900 mb-1">Edit Account Profile</h3>
            <p className="text-xs text-gray-500 mb-6">Update your contact information.</p>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={editForm.phone}
                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  placeholder="+91 9876543210"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  City Location
                </label>
                <input
                  type="text"
                  value={editForm.city}
                  onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                  placeholder="e.g. Mumbai"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="px-6 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold flex items-center gap-2 transition shadow-md shadow-pink-200 disabled:opacity-50"
                >
                  <FaSave /> {savingProfile ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Profile;