import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import PaymentReceiptModal from "../components/PaymentReceiptModal";
import { FaCheckCircle, FaBookmark, FaFileInvoice, FaArrowRight, FaMoneyBillWave, FaShieldAlt } from "react-icons/fa";

const PaymentSuccess = () => {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [bookingData, setBookingData] = useState(location.state?.booking || null);
  const [paymentData, setPaymentData] = useState(location.state?.payment || null);
  const [loading, setLoading] = useState(!location.state?.booking);

  const queryBookingId = searchParams.get("bookingId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!bookingData && queryBookingId && token) {
      fetchPaymentInfo(queryBookingId);
    } else {
      setLoading(false);
    }
  }, [queryBookingId, token]);

  const fetchPaymentInfo = async (bId) => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/payments/booking/${bId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setBookingData(res.data.booking);
        setPaymentData(res.data.payment);
      }
    } catch (err) {
      console.error("Fetch payment info error:", err);
    } finally {
      setLoading(false);
    }
  };

  const totalAmount = bookingData?.totalAmount || bookingData?.service?.price || paymentData?.totalAmount || 0;
  const advanceAmount = bookingData?.advanceAmount || paymentData?.advanceAmount || 1000;
  const remainingAmount = bookingData?.remainingAmount || paymentData?.remainingAmount || Math.max(0, totalAmount - advanceAmount);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="max-w-xl mx-auto px-6 py-16 w-full text-center flex-grow flex items-center justify-center">
        {loading ? (
          <div className="p-12 text-gray-400 font-semibold text-sm">Verifying transaction details...</div>
        ) : (
          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-100 w-full relative overflow-hidden">
            {/* Top Glow Accent */}
            <div className="absolute -top-16 -right-16 w-36 h-36 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg shadow-emerald-200/50">
              <FaCheckCircle />
            </div>

            <span className="bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-3">
              ✓ PAYMENT VERIFIED & SECURED
            </span>

            <h1 className="text-3xl font-black text-gray-900 mb-2">Advance Payment Successful!</h1>
            <p className="text-gray-500 text-xs sm:text-sm mb-6 leading-relaxed">
              Your online advance payment has been verified by the server and logged in MongoDB. Your wedding booking is confirmed!
            </p>

            {/* Financial Summary Box */}
            <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 text-left text-xs space-y-3 mb-6">
              <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-bold">Booking Status:</span>
                <span className="font-extrabold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full uppercase">
                  {bookingData?.status || "Accepted"}
                </span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-bold">Service Title:</span>
                <span className="font-extrabold text-gray-900 truncate max-w-[200px]">
                  {bookingData?.service?.title || "Wedding Package"}
                </span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                <span className="text-gray-500 font-bold">Total Service Price:</span>
                <span className="font-extrabold text-pink-600 text-sm">
                  ₹{Number(totalAmount).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-gray-200 bg-emerald-50/60 p-2 rounded-xl border border-emerald-100">
                <span className="text-emerald-800 font-extrabold">✓ Advance Paid Online:</span>
                <span className="font-black text-emerald-600 text-base">
                  ₹{Number(advanceAmount).toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between items-center p-2 rounded-xl bg-amber-50/60 border border-amber-100">
                <span className="text-amber-900 font-extrabold">Remaining Due (Offline):</span>
                <span className="font-black text-amber-700 text-base">
                  ₹{Number(remainingAmount).toLocaleString("en-IN")}
                </span>
              </div>

              {(paymentData?.razorpayPaymentId || bookingData?.paymentId) && (
                <div className="pt-1 text-[11px] text-gray-400 font-mono">
                  Txn ID: <strong>{paymentData?.razorpayPaymentId || bookingData?.paymentId}</strong>
                </div>
              )}
            </div>

            {/* Offline Collection Callout */}
            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-xl text-amber-900 text-xs text-left mb-6 flex items-start gap-2">
              <FaMoneyBillWave className="text-amber-600 text-base shrink-0 mt-0.5" />
              <p>
                The remaining balance of <strong>₹{Number(remainingAmount).toLocaleString("en-IN")}</strong> will be collected offline directly by vendor <strong>{bookingData?.vendor?.name || "your vendor"}</strong> after completing the service.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setShowReceiptModal(true)}
                className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-extrabold px-5 py-3 rounded-xl text-xs transition shadow-md shadow-purple-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaFileInvoice /> View / Download Receipt
              </button>

              <Link
                to="/my-bookings"
                className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white font-extrabold px-5 py-3 rounded-xl text-xs transition shadow-md shadow-pink-200 flex items-center justify-center gap-2"
              >
                <FaBookmark /> Go to My Bookings
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Payment Receipt Modal */}
      {showReceiptModal && (
        <PaymentReceiptModal
          booking={bookingData}
          payment={paymentData}
          onClose={() => setShowReceiptModal(false)}
        />
      )}

      <Footer />
    </div>
  );
};

export default PaymentSuccess;
