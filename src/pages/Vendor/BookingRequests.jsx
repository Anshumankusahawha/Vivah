import React, { useEffect, useState } from "react";
import axios from "axios";
import VendorLayout from "../../components/Vendor/VendorLayout";
import { FaCalendarCheck, FaCheckCircle, FaTimesCircle, FaClock, FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCreditCard, FaMoneyBillWave, FaHashtag, FaInfoCircle } from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const BookingRequests = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const token = localStorage.getItem("vendorToken") || localStorage.getItem("token");

  useEffect(() => {
    fetchBookings();
  }, [token]);

  const fetchBookings = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bookings/vendor", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        setBookings(res.data.bookings || []);
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to fetch booking requests", "error");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const res = await axios.patch(
        `http://localhost:5000/api/bookings/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        showToast(`Booking ${status.toLowerCase()} successfully`, "success");
        fetchBookings();
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to update status", "error");
    }
  };

  return (
    <VendorLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
            <FaCalendarCheck className="text-pink-600" /> Customer Booking Requests
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Review incoming event requests, track online advance payments, and handle bookings.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400 font-medium">Loading booking requests...</div>
      ) : bookings.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center max-w-md mx-auto my-8">
          <FaCalendarCheck className="text-5xl text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">No Booking Requests</h2>
          <p className="text-gray-500 text-sm">
            When customers request your wedding services, their bookings will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {bookings.map((booking) => {
            const isAdvancePaid = booking.status === "Advance Paid" || booking.paymentStatus === "Advance Paid" || booking.advancePaid;
            const isAccepted = booking.status === "Accepted" || isAdvancePaid;
            const isRejected = booking.status === "Rejected";
            const servicePrice = booking.totalAmount || booking.service?.price || 0;
            const advanceAmount = booking.advanceAmount || (servicePrice > 0 ? Math.min(servicePrice, 1000) : 1000);
            const remainingAmount = booking.remainingAmount || Math.max(0, servicePrice - advanceAmount);

            const bookingDateKey = booking.eventDateKey || (booking.eventDate ? new Date(booking.eventDate).toISOString().split("T")[0] : "");

            // Check if another accepted booking exists for this vendor on the same event date
            const hasConflictingAcceptedBooking = bookings.some(
              (b) =>
                b._id !== booking._id &&
                (b.status === "Accepted" || b.status === "Advance Paid" || b.status === "Completed") &&
                (b.eventDateKey === bookingDateKey ||
                  (b.eventDate && new Date(b.eventDate).toISOString().split("T")[0] === bookingDateKey))
            );

            return (
              <div
                key={booking._id}
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100">
                    <div>
                      <span className="text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full uppercase">
                        {booking.service?.category || "Service"}
                      </span>
                      <h2 className="text-xl font-extrabold text-gray-900 mt-2">
                        {booking.service?.title || "Wedding Service"}
                      </h2>
                      <span className="text-lg font-black text-pink-600 mt-1 block">
                        ₹{Number(servicePrice).toLocaleString("en-IN")}
                      </span>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                          isAdvancePaid
                            ? "bg-emerald-100 text-emerald-800"
                            : isAccepted
                            ? "bg-blue-100 text-blue-800"
                            : isRejected
                            ? "bg-rose-100 text-rose-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {isAdvancePaid && <FaCheckCircle className="text-emerald-600" />}
                        {isAccepted && !isAdvancePaid && <FaCheckCircle className="text-blue-600" />}
                        {isRejected && <FaTimesCircle className="text-rose-600" />}
                        {!isAccepted && !isRejected && <FaClock className="text-amber-600" />}
                        {booking.status}
                      </span>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          isAdvancePaid ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        Payment: {isAdvancePaid ? "Advance Paid" : "Not Paid"}
                      </span>
                    </div>
                  </div>

                  {/* Customer Info & Selected Add-ons */}
                  <div className="py-4 space-y-3 text-sm text-gray-600 border-b border-gray-100">
                    <p className="flex items-center gap-2">
                      <FaUser className="text-pink-500 text-xs" /> <strong className="text-gray-800">Customer:</strong> {booking.customerName}
                    </p>
                    <p className="flex items-center gap-2">
                      <FaEnvelope className="text-gray-400 text-xs" /> {booking.customerEmail}
                    </p>
                    <p className="flex items-center gap-2">
                      <FaPhone className="text-gray-400 text-xs" /> {booking.customerPhone}
                    </p>
                    <p className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-gray-400 text-xs" /> <strong className="text-gray-800">Venue Address:</strong> {booking.address}
                    </p>
                    <div className="flex items-center justify-between bg-purple-50/60 p-3 rounded-2xl border border-purple-100">
                      <p className="flex items-center gap-2 text-xs">
                        <FaCalendarCheck className="text-purple-600 text-sm" />
                        <strong className="text-gray-900">Event Date:</strong>{" "}
                        <span className="font-extrabold text-purple-700 text-sm">
                          {new Date(booking.eventDate).toLocaleDateString("en-IN", {
                            weekday: "short",
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </p>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          isAccepted
                            ? "bg-blue-100 text-blue-800"
                            : hasConflictingAcceptedBooking
                            ? "bg-rose-100 text-rose-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        {isAccepted ? "Booked" : hasConflictingAcceptedBooking ? "❌ Already Booked" : "✓ Available"}
                      </span>
                    </div>

                    {booking.message && (
                      <p className="bg-gray-50 p-3 rounded-xl text-xs text-gray-500 italic">
                        "{booking.message}"
                      </p>
                    )}

                    {/* Selected Add-ons Section for Vendor */}
                    <div className="mt-3 bg-pink-50/50 p-3.5 rounded-2xl border border-pink-100 space-y-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-gray-700">Base Service Price:</span>
                        <span className="font-bold text-gray-900">₹{Number(booking.basePrice || booking.service?.price || 0).toLocaleString("en-IN")}</span>
                      </div>

                      {booking.selectedOptions && booking.selectedOptions.length > 0 ? (
                        <div>
                          <span className="text-[11px] font-extrabold text-pink-700 uppercase tracking-wider block mb-1">
                            Selected Add-ons ({booking.selectedOptions.length}):
                          </span>
                          <div className="space-y-1">
                            {booking.selectedOptions.map((opt, idx) => (
                              <div key={idx} className="bg-white p-2 rounded-xl border border-pink-100 flex items-center justify-between text-xs">
                                <span className="font-bold text-gray-800 flex items-center gap-1.5">
                                  <FaCheckCircle className="text-pink-500 text-xs shrink-0" /> {opt.name}
                                </span>
                                <span className="font-extrabold text-pink-600">+₹{Number(opt.price).toLocaleString("en-IN")}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-gray-400 italic">No extra add-ons selected by customer.</p>
                      )}

                      <div className="pt-2 border-t border-pink-200 flex justify-between items-center text-xs font-black">
                        <span className="text-gray-800">Total Booking Price:</span>
                        <span className="text-sm text-pink-600">₹{Number(servicePrice).toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Details Section if Advance Paid */}
                  {isAdvancePaid ? (
                    <div className="my-4 bg-emerald-50/70 border border-emerald-200 p-4 rounded-2xl text-xs">
                      <h4 className="font-extrabold text-emerald-900 flex items-center gap-1.5 text-sm mb-2">
                        <FaCreditCard className="text-emerald-600" /> Advance Payment Details
                      </h4>

                      <div className="grid grid-cols-2 gap-2 text-gray-700 font-medium mb-3">
                        <div>
                          <span className="text-gray-500 block">Advance Paid:</span>
                          <span className="font-extrabold text-emerald-700 text-sm">₹{Number(advanceAmount).toLocaleString("en-IN")}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Remaining Amount:</span>
                          <span className="font-extrabold text-amber-800 text-sm">₹{Number(remainingAmount).toLocaleString("en-IN")}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Transaction ID:</span>
                          <span className="font-mono font-bold text-gray-800">{booking.paymentId || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Payment Method:</span>
                          <span className="font-bold text-gray-800">Razorpay Online</span>
                        </div>
                      </div>

                      <div className="bg-white/80 p-3 rounded-xl border border-emerald-200 text-emerald-900 flex items-start gap-2">
                        <FaInfoCircle className="text-emerald-600 mt-0.5 shrink-0" />
                        <p className="text-xs">
                          Customer has paid advance amount of <strong>₹{Number(advanceAmount).toLocaleString("en-IN")}</strong> online. You will collect the remaining <strong>₹{Number(remainingAmount).toLocaleString("en-IN")}</strong> directly offline after completing the service.
                        </p>
                      </div>
                    </div>
                  ) : (
                    isAccepted ? (
                      <div className="my-3 bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-800 flex items-center gap-2">
                        <FaClock className="text-amber-600 shrink-0" />
                        <span>Awaiting customer advance payment of <strong>₹{Number(advanceAmount).toLocaleString("en-IN")}</strong> online.</span>
                      </div>
                    ) : hasConflictingAcceptedBooking && (
                      <div className="my-3 bg-rose-50 p-3 rounded-xl border border-rose-200 text-xs text-rose-800 flex items-center gap-2">
                        <FaTimesCircle className="text-rose-600 shrink-0 text-sm" />
                        <span>
                          ❌ <strong>Cannot Accept:</strong> You already have an accepted booking on{" "}
                          <strong>{new Date(booking.eventDate).toLocaleDateString()}</strong>.
                        </span>
                      </div>
                    )
                  )}
                </div>

                {/* Vendor Action Buttons */}
                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => updateStatus(booking._id, "Accepted")}
                    disabled={isAccepted || hasConflictingAcceptedBooking}
                    className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                      isAccepted
                        ? "bg-emerald-100 text-emerald-700 cursor-default"
                        : hasConflictingAcceptedBooking
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed border border-gray-300"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-200"
                    }`}
                  >
                    <FaCheckCircle /> {isAccepted ? (isAdvancePaid ? "Advance Paid & Confirmed" : "Accepted") : hasConflictingAcceptedBooking ? "Unavailable (Already Booked)" : "Accept Booking"}
                  </button>

                  {!isAdvancePaid && (
                    <button
                      onClick={() => updateStatus(booking._id, "Rejected")}
                      disabled={isRejected}
                      className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition ${
                        isRejected
                          ? "bg-rose-100 text-rose-700 cursor-default"
                          : "bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-200"
                      }`}
                    >
                      <FaTimesCircle /> {isRejected ? "Rejected" : "Reject Booking"}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </VendorLayout>
  );
};

export default BookingRequests;