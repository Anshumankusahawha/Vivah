import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import { FaBookmark, FaArrowLeft, FaCheckCircle, FaClock, FaTimesCircle, FaBan } from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchBookings();
  }, [token]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setBookings(res.data.bookings || []);
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to fetch bookings", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <FaBookmark className="text-amber-600" /> Platform Bookings Audit Log
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Comprehensive list of all customer booking transactions and vendor responses.
            </p>
          </div>

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 text-amber-600 font-semibold text-sm hover:underline"
          >
            <FaArrowLeft /> Back to Admin Dashboard
          </Link>
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-gray-400">Loading platform bookings...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6">Service</th>
                    <th className="py-4 px-6">Customer</th>
                    <th className="py-4 px-6">Vendor</th>
                    <th className="py-4 px-6">Event Date</th>
                    <th className="py-4 px-6">Total Price</th>
                    <th className="py-4 px-6">Advance Paid</th>
                    <th className="py-4 px-6">Remaining (Offline)</th>
                    <th className="py-4 px-6">Payment / Txn ID</th>
                    <th className="py-4 px-6 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {bookings.map((booking) => {
                    const isAdvancePaid = booking.paymentStatus === "Paid" || booking.paymentStatus === "Advance Paid" || booking.advancePaid || booking.status === "Advance Paid";
                    const totalPrice = booking.totalAmount || booking.service?.price || 0;
                    const defaultAdv = totalPrice > 0 ? Math.min(totalPrice, 1000) : 1000;
                    const advanceAmount = isAdvancePaid ? (booking.advanceAmount || defaultAdv) : defaultAdv;
                    const remainingAmount = booking.remainingAmount || Math.max(0, totalPrice - advanceAmount);

                    return (
                      <tr key={booking._id} className="hover:bg-gray-50/50 transition">
                        <td className="py-4 px-6 font-bold text-gray-900">
                          {booking.service?.title || "N/A"}
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          <div className="font-semibold text-gray-800">{booking.customerName}</div>
                          <div className="text-xs text-gray-400">{booking.customerEmail}</div>
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          <div className="font-semibold text-gray-800">{booking.vendor?.name || "N/A"}</div>
                          <div className="text-xs text-gray-400">{booking.vendor?.phone}</div>
                        </td>
                        <td className="py-4 px-6 text-gray-600">
                          <div className="font-bold text-gray-900">
                            {new Date(booking.eventDate).toLocaleDateString("en-IN", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </div>
                          <span
                            className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                              booking.status === "Accepted" || isAdvancePaid || booking.status === "Completed"
                                ? "bg-rose-100 text-rose-800"
                                : booking.status === "Pending"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {booking.status === "Accepted" || isAdvancePaid || booking.status === "Completed"
                              ? "🔒 Vendor Locked"
                              : booking.status === "Pending"
                              ? "⏳ Pending Check"
                              : "Free / Released"}
                          </span>
                        </td>
                        <td className="py-4 px-6 font-extrabold text-gray-900">
                          ₹{Number(totalPrice).toLocaleString("en-IN")}
                        </td>
                        <td className="py-4 px-6 font-extrabold text-emerald-600">
                          ₹{Number(advanceAmount).toLocaleString("en-IN")}
                        </td>
                        <td className="py-4 px-6 font-bold text-amber-700">
                          ₹{Number(remainingAmount).toLocaleString("en-IN")}
                        </td>
                        <td className="py-4 px-6">
                          <div className={`text-xs font-bold ${isAdvancePaid ? "text-emerald-700" : "text-amber-700"}`}>
                            {isAdvancePaid ? "Advance Paid" : "Not Paid"}
                          </div>
                          {booking.paymentId && (
                            <div className="font-mono text-[10px] text-pink-600">{booking.paymentId}</div>
                          )}
                        </td>
                        <td className="py-4 px-6 text-right">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                            isAdvancePaid
                              ? "bg-emerald-100 text-emerald-800"
                              : booking.status === "Accepted"
                              ? "bg-blue-100 text-blue-800"
                              : booking.status === "Pending"
                              ? "bg-amber-100 text-amber-800"
                              : booking.status === "Rejected"
                              ? "bg-rose-100 text-rose-800"
                              : "bg-gray-100 text-gray-700"
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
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

export default ManageBookings;
