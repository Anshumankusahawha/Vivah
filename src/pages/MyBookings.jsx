import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import BookingReceiptModal from "../components/BookingReceiptModal";
import PaymentReceiptModal from "../components/PaymentReceiptModal";
import { FaCalendarAlt, FaUser, FaCheckCircle, FaTimesCircle, FaClock, FaCreditCard, FaFileInvoice, FaBan, FaArrowRight, FaLock, FaReceipt } from "react-icons/fa";
import { useToast } from "../context/ToastContext";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [selectedPaymentReceipt, setSelectedPaymentReceipt] = useState(null);
  const [payingBookingId, setPayingBookingId] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const token = localStorage.getItem("token");

  // Read status query param (e.g. ?status=Pending)
  const queryParams = new URLSearchParams(location.search);
  const initialStatusFilter = queryParams.get("status") || "All";
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);

  useEffect(() => {
    const statusFromUrl = new URLSearchParams(location.search).get("status");
    if (statusFromUrl) {
      setStatusFilter(statusFromUrl);
    }
  }, [location.search]);

  useEffect(() => {
    fetchBookings();
  }, [token]);

  const fetchBookings = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bookings/my-bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setBookings(res.data.bookings || []);
      }
    } catch (error) {
      console.error(error);
      showToast("Could not load bookings", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking request?")) return;

    try {
      const res = await axios.put(
        `http://localhost:5000/api/bookings/${id}/cancel`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        showToast("Booking cancelled successfully", "success");
        fetchBookings();
      }
    } catch (error) {
      showToast(error.response?.data?.message || "Could not cancel booking", "error");
    }
  };

  const handlePayAdvance = async (booking) => {
    try {
      setPayingBookingId(booking._id);

      const orderRes = await axios.post(
        "http://localhost:5000/api/payments/create-order",
        { bookingId: booking._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!orderRes.data.success) {
        showToast(orderRes.data.message || "Failed to initialize advance payment", "error");
        setPayingBookingId(null);
        return;
      }

      const { order, isDemoMode } = orderRes.data;

      if (isDemoMode || !window.Razorpay) {
        // Execute Demo / Test Advance Payment Verification
        const verifyRes = await axios.post(
          "http://localhost:5000/api/payments/verify",
          {
            razorpay_order_id: order.id,
            razorpay_payment_id: `pay_demo_${Date.now()}`,
            razorpay_signature: "demo_signature",
            paymentId: order.paymentId,
            bookingId: booking._id,
            paymentMethod: "Razorpay Online (UPI/Card - Test)",
            isDemoMode: true,
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (verifyRes.data.success) {
          showToast(`Advance Payment of ₹${order.advanceAmount || 1000} Verified! Receipts Unlocked.`, "success");
          fetchBookings();
          navigate("/payment-success", { state: { booking: verifyRes.data.booking, payment: verifyRes.data.payment } });
        } else {
          showToast(verifyRes.data.message || "Payment verification failed", "error");
        }
        setPayingBookingId(null);
        return;
      }

      const options = {
        key: order.key,
        amount: order.amount,
        currency: order.currency,
        name: "Vivah Weddings",
        description: `Advance Payment for ${booking.service?.title}`,
        order_id: order.id,
        handler: async function (response) {
          try {
            const verifyRes = await axios.post(
              "http://localhost:5000/api/payments/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                paymentId: order.paymentId,
                bookingId: booking._id,
                paymentMethod: "Razorpay Online (UPI/Card)",
              },
              { headers: { Authorization: `Bearer ${token}` } }
            );

            if (verifyRes.data.success) {
              showToast("Advance Payment Verified & Recorded!", "success");
              fetchBookings();
              navigate("/payment-success", { state: { booking: verifyRes.data.booking, payment: verifyRes.data.payment } });
            } else {
              showToast(verifyRes.data.message || "Payment verification failed", "error");
            }
          } catch (err) {
            console.error(err);
            showToast(err.response?.data?.message || "Payment verification failed", "error");
          } finally {
            setPayingBookingId(null);
          }
        },
        modal: {
          ondismiss: function () {
            showToast("Payment checkout cancelled. No funds were debited.", "info");
            setPayingBookingId(null);
          },
        },
        prefill: {
          name: booking.customerName,
          email: booking.customerEmail,
          contact: booking.customerPhone,
        },
        theme: {
          color: "#db2777",
        },
      };

      const rzp1 = new window.Razorpay(options);
      rzp1.on("payment.failed", function (response) {
        showToast(`Payment Failed: ${response.error?.description || "Transaction failed"}`, "error");
        navigate("/payment-failure");
        setPayingBookingId(null);
      });
      rzp1.open();
    } catch (error) {
      console.error("Payment error:", error);
      showToast(error.response?.data?.message || "Could not process advance payment", "error");
      setPayingBookingId(null);
    }
  };

  // Filter bookings based on active status filter
  const filteredBookings = statusFilter === "All"
    ? bookings
    : bookings.filter((b) => b.status === statusFilter);

  const filterTabs = ["All", "Pending", "Accepted", "Advance Paid", "Completed", "Rejected", "Cancelled"];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">
              My Wedding Bookings
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Track request status, pay advance online, and download official receipts.
            </p>
          </div>

          <Link
            to="/services"
            className="hidden sm:flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition shadow-md shadow-pink-200"
          >
            Book More Services <FaArrowRight />
          </Link>
        </div>

        {/* Filter Tab Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setStatusFilter(tab);
                navigate(tab === "All" ? "/my-bookings" : `/my-bookings?status=${tab}`);
              }}
              className={`px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition shrink-0 ${
                statusFilter === tab
                  ? "bg-pink-600 text-white shadow-md shadow-pink-200"
                  : "bg-white text-gray-600 hover:bg-pink-50 hover:text-pink-600 border border-gray-200"
              }`}
            >
              {tab} {tab !== "All" && `(${bookings.filter((b) => b.status === tab).length})`}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {loading ? (
          <div className="space-y-6">
            {[1, 2].map((n) => (
              <div key={n} className="bg-white rounded-3xl h-64 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto shadow-sm border border-gray-100 my-8">
            <FaCalendarAlt className="text-5xl text-pink-500 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No {statusFilter !== "All" ? statusFilter : ""} Bookings Found</h3>
            <p className="text-gray-500 text-sm mb-6">
              {statusFilter !== "All"
                ? `You have no bookings currently with status '${statusFilter}'.`
                : "You haven't submitted any booking requests yet. Discover top wedding vendors to get started!"}
            </p>
            <Link
              to="/services"
              className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition inline-block shadow-md shadow-pink-200"
            >
              Browse Services
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking) => {
              const isAdvancePaid = booking.status === "Advance Paid" || booking.paymentStatus === "Advance Paid" || booking.advancePaid;
              const isAccepted = booking.status === "Accepted" && !isAdvancePaid;
              const isPending = booking.status === "Pending";
              const isRejected = booking.status === "Rejected";
              const isCancelled = booking.status === "Cancelled";
              const isCompleted = booking.status === "Completed";

              const servicePrice = booking.totalAmount || booking.service?.price || 0;
              const advanceAmount = booking.advanceAmount || booking.service?.advanceAmount || 500;
              const remainingAmount = booking.remainingAmount || (servicePrice - advanceAmount);

              return (
                <div
                  key={booking._id}
                  className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 hover:shadow-md transition"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-gray-100">
                    <div className="flex items-start gap-4">
                      <img
                        src={
                          booking.service?.image ||
                          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
                        }
                        alt={booking.service?.title}
                        className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-2xl shrink-0 shadow-sm"
                      />

                      <div>
                        <span className="text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-full uppercase tracking-wider">
                          {booking.service?.city || "Local"}
                        </span>
                        <h3 className="text-xl font-extrabold text-gray-900 mt-2">
                          {booking.service?.title || "Wedding Service"}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1 flex items-center gap-1.5">
                          <FaUser className="text-pink-500" /> Vendor: <strong>{booking.vendor?.name || "Verified Vendor"}</strong> ({booking.vendor?.phone || "N/A"})
                        </p>
                        <p className="text-sm text-gray-600 mt-1 flex items-center gap-1.5 font-medium">
                          <FaCalendarAlt className="text-purple-600" /> Event Date:{" "}
                          <strong className="text-purple-700 font-extrabold">
                            {new Date(booking.eventDate).toLocaleDateString("en-IN", {
                              weekday: "short",
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </strong>
                        </p>
                      </div>
                    </div>

                    <div className="text-left lg:text-right flex flex-col justify-between">
                      <div>
                        <span className="text-xs text-gray-400 block font-medium">Service Total Price</span>
                        <span className="text-2xl font-black text-pink-600">
                          ₹{Number(servicePrice).toLocaleString("en-IN")}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center lg:justify-end gap-2 flex-wrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                          isAdvancePaid
                            ? "bg-emerald-100 text-emerald-800"
                            : isAccepted
                            ? "bg-blue-100 text-blue-800"
                            : isPending
                            ? "bg-amber-100 text-amber-800"
                            : isRejected
                            ? "bg-rose-100 text-rose-800"
                            : "bg-gray-100 text-gray-700"
                        }`}>
                          {isAdvancePaid && <FaCheckCircle className="text-emerald-600" />}
                          {isAccepted && <FaCheckCircle className="text-blue-600" />}
                          {isPending && <FaClock className="text-amber-600" />}
                          {isRejected && <FaTimesCircle className="text-rose-600" />}
                          {isCancelled && <FaBan />}
                          Status: {booking.status}
                        </span>

                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          isAccepted || isAdvancePaid
                            ? "bg-purple-100 text-purple-800"
                            : isPending
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-gray-100 text-gray-600"
                        }`}>
                          Availability: {isAccepted || isAdvancePaid ? "Vendor booked for this date" : isPending ? "Waiting for vendor confirmation" : "Released"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Selected Options & Price Breakdown Box */}
                  <div className="my-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 space-y-3 text-xs">
                    <div className="flex flex-wrap justify-between items-center pb-2 border-b border-gray-200">
                      <div>
                        <span className="text-gray-500 font-bold uppercase tracking-wider block text-[10px]">Base Service Price</span>
                        <span className="font-bold text-gray-900 text-sm">₹{Number(booking.basePrice || booking.service?.price || 0).toLocaleString("en-IN")}</span>
                      </div>

                      <div>
                        <span className="text-gray-500 font-bold uppercase tracking-wider block text-[10px]">Total Booking Amount</span>
                        <span className="font-extrabold text-pink-600 text-base">₹{Number(servicePrice).toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    {booking.selectedOptions && booking.selectedOptions.length > 0 ? (
                      <div>
                        <span className="text-pink-600 font-extrabold uppercase tracking-wider text-[10px] block mb-1.5">
                          Selected Add-on Options ({booking.selectedOptions.length})
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                          {booking.selectedOptions.map((opt, idx) => (
                            <div key={idx} className="bg-white p-2 rounded-xl border border-gray-200 flex items-center justify-between font-medium">
                              <span className="text-gray-800 font-bold flex items-center gap-1.5">
                                <FaCheckCircle className="text-emerald-500 text-xs shrink-0" /> {opt.name}
                              </span>
                              <span className="text-pink-600 font-bold">+₹{Number(opt.price).toLocaleString("en-IN")}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-400 italic text-[11px]">No add-on options selected for this booking.</p>
                    )}

                    {(isAccepted || isAdvancePaid) && (
                      <div className="pt-2 border-t border-gray-200 flex flex-wrap justify-between items-center text-xs gap-3">
                        <div>
                          <span className="text-gray-500 block">Advance Amount (Online):</span>
                          <span className="font-bold text-emerald-700 text-sm">₹{Number(advanceAmount).toLocaleString("en-IN")}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 block">Remaining Amount (Offline):</span>
                          <span className="font-bold text-amber-700 text-sm">₹{Number(remainingAmount).toLocaleString("en-IN")}</span>
                        </div>
                        {isAdvancePaid && booking.paymentId && (
                          <div>
                            <span className="text-gray-500 block">Transaction ID:</span>
                            <span className="font-mono font-bold text-pink-600">{booking.paymentId}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions Footer */}
                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                    {/* Receipts Buttons section */}
                    <div>
                      {isAdvancePaid ? (
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            onClick={() => setSelectedReceipt(booking)}
                            className="px-4 py-2 bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                          >
                            <FaFileInvoice className="text-pink-600" /> Download Booking Receipt
                          </button>
                          <button
                            onClick={() => setSelectedPaymentReceipt(booking)}
                            className="px-4 py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
                          >
                            <FaReceipt className="text-purple-600" /> Download Payment Receipt
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                          <FaLock className="text-amber-500 text-sm" />
                          <span>Receipt locked. Complete advance payment to unlock.</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      {isPending && (
                        <button
                          onClick={() => handleCancelBooking(booking._id)}
                          className="px-4 py-2 rounded-xl text-xs font-semibold text-rose-600 border border-rose-200 hover:bg-rose-50 transition"
                        >
                          Cancel Booking
                        </button>
                      )}

                      {isAccepted && (
                        <button
                          onClick={() => handlePayAdvance(booking)}
                          disabled={payingBookingId === booking._id}
                          className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 shadow-md shadow-emerald-200 transition flex items-center gap-1.5"
                        >
                          <FaCreditCard /> {payingBookingId === booking._id ? "Processing..." : `Pay Advance ₹${Number(advanceAmount).toLocaleString("en-IN")}`}
                        </button>
                      )}

                      {isAdvancePaid && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-xl flex items-center gap-1.5">
                            <FaCheckCircle className="text-emerald-600" /> Advance Payment Successful
                          </span>

                          {booking.service?._id && (
                            <Link
                              to={`/service/${booking.service._id}`}
                              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition shadow-sm"
                            >
                              ⭐ Leave Review
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Printable Booking Receipt Modal */}
      {selectedReceipt && (
        <BookingReceiptModal
          booking={selectedReceipt}
          onClose={() => setSelectedReceipt(null)}
        />
      )}

      {/* Printable Payment Receipt Modal */}
      {selectedPaymentReceipt && (
        <PaymentReceiptModal
          booking={selectedPaymentReceipt}
          onClose={() => setSelectedPaymentReceipt(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default MyBookings;