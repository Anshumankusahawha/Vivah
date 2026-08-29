import React, { useEffect, useState } from "react";
import axios from "axios";

const BookingTable = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("vendorToken") || localStorage.getItem("token");

  useEffect(() => {
    fetchBookings();
  }, [token]);

  const fetchBookings = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bookings/vendor", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setBookings(res.data.bookings || []);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mt-6">
      <h2 className="text-xl font-extrabold text-gray-900 mb-4">
        Recent Booking Requests
      </h2>

      {loading ? (
        <div className="py-6 text-center text-gray-400 text-sm">Loading bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="py-6 text-center text-gray-400 text-sm">No recent bookings found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <th className="p-3">Customer</th>
                <th className="p-3">Service</th>
                <th className="p-3">Event Date</th>
                <th className="p-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {bookings.slice(0, 5).map((item) => (
                <tr key={item._id} className="hover:bg-gray-50/50 transition">
                  <td className="p-3 font-semibold text-gray-900">{item.customerName}</td>
                  <td className="p-3 text-gray-600">{item.service?.title || "Service"}</td>
                  <td className="p-3 text-gray-500 text-xs">{new Date(item.eventDate).toLocaleDateString()}</td>
                  <td className="p-3 text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        item.status === "Accepted"
                          ? "bg-emerald-100 text-emerald-700"
                          : item.status === "Pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BookingTable;