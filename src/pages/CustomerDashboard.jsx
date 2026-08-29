import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { FaBookmark, FaClock, FaCheckCircle, FaTimesCircle, FaUser, FaSearch, FaHeart, FaUserEdit, FaArrowRight } from "react-icons/fa";
import { useToast } from "../context/ToastContext";

const CustomerDashboard = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [customer, setCustomer] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, accepted: 0, rejected: 0 });
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setCustomer(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    fetchCustomerBookings();
  }, [token]);

  const fetchCustomerBookings = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bookings/my-bookings", {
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
    } catch (error) {
      console.error(error);
      showToast("Could not load customer dashboard data", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-purple-700 text-white rounded-3xl p-8 sm:p-10 mb-8 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <span className="bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Customer Control Center
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3">
              Welcome back, {customer?.name || "Customer"} 👋
            </h1>
            <p className="mt-2 text-pink-100 text-base max-w-xl">
              Track your wedding service bookings, review vendor confirmations, pay online, and update your wedding planning details.
            </p>
          </div>
        </div>

        {/* Clickable Statistics Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {/* Card 1: Total Bookings */}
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

          {/* Card 2: Pending Bookings */}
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

          {/* Card 3: Accepted Bookings */}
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

          {/* Card 4: Rejected Bookings */}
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

        {/* Quick Links Navigation Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Link
            to="/services"
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition group"
          >
            <FaSearch className="text-3xl text-pink-600 mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-bold text-gray-900">Explore Services</h3>
            <p className="text-gray-500 text-xs mt-1">Browse top banquet halls, caterers & decor</p>
          </Link>

          <Link
            to="/my-bookings"
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition group"
          >
            <FaBookmark className="text-3xl text-purple-600 mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-bold text-gray-900">My Bookings</h3>
            <p className="text-gray-500 text-xs mt-1">View timeline, receipt & payment options</p>
          </Link>

          <Link
            to="/wishlist"
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition group"
          >
            <FaHeart className="text-3xl text-rose-500 mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-bold text-gray-900">My Wishlist</h3>
            <p className="text-gray-500 text-xs mt-1">View saved favorite services</p>
          </Link>

          <Link
            to="/profile"
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition group"
          >
            <FaUserEdit className="text-3xl text-emerald-600 mb-3 group-hover:scale-110 transition" />
            <h3 className="text-lg font-bold text-gray-900">Edit Profile</h3>
            <p className="text-gray-500 text-xs mt-1">Update contact details & location</p>
          </Link>
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900">Recent Booking Activity</h2>
              <p className="text-gray-500 text-xs mt-0.5">Your latest booked services and confirmation updates</p>
            </div>
            <Link
              to="/my-bookings"
              className="text-pink-600 hover:text-pink-700 text-sm font-bold flex items-center gap-1 hover:underline"
            >
              View All Bookings <FaArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="py-8 text-center text-gray-400 text-sm">Loading activity...</div>
          ) : bookings.length === 0 ? (
            <div className="py-8 text-center text-gray-400 text-sm">
              No recent bookings found. Start by exploring our top wedding services!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="p-3">Service</th>
                    <th className="p-3">Vendor</th>
                    <th className="p-3">Event Date</th>
                    <th className="p-3">Price</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {bookings.slice(0, 5).map((b) => (
                    <tr key={b._id} className="hover:bg-gray-50/50 transition">
                      <td className="p-3 font-bold text-gray-900">{b.service?.title || "Service"}</td>
                      <td className="p-3 text-gray-600">{b.vendor?.name || "Verified Vendor"}</td>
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

      <Footer />
    </div>
  );
};

export default CustomerDashboard;
