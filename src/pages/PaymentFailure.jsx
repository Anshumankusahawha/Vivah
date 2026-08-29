import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { FaTimesCircle, FaUndo, FaBookmark, FaExclamationTriangle } from "react-icons/fa";

const PaymentFailure = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="max-w-xl mx-auto px-6 py-16 w-full text-center flex-grow flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-100 w-full relative overflow-hidden">
          <div className="w-20 h-20 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg shadow-rose-200/50">
            <FaTimesCircle />
          </div>

          <span className="bg-rose-100 text-rose-800 text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full inline-block mb-3">
            ❌ TRANSACTION NOT VERIFIED
          </span>

          <h1 className="text-3xl font-black text-gray-900 mb-2">Payment Failed or Cancelled</h1>
          <p className="text-gray-500 text-xs sm:text-sm mb-6 leading-relaxed">
            Your online advance transaction was not completed or signature verification failed. Your booking has <strong>NOT</strong> been marked as paid.
          </p>

          <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl text-xs text-rose-900 text-left mb-6 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-rose-800">
              <FaExclamationTriangle className="text-sm" /> Transaction Protection Notice:
            </div>
            <p className="text-rose-700">
              No receipt has been issued. You can try paying your advance again anytime from your customer bookings dashboard.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/my-bookings"
              className="w-full sm:w-auto bg-pink-600 hover:bg-pink-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs transition shadow-md shadow-pink-200 flex items-center justify-center gap-2"
            >
              <FaUndo /> Try Paying Advance Again
            </Link>

            <Link
              to="/my-bookings"
              className="w-full sm:w-auto bg-gray-100 hover:bg-gray-200 text-gray-700 font-extrabold px-6 py-3 rounded-xl text-xs transition flex items-center justify-center gap-2"
            >
              <FaBookmark /> My Bookings
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PaymentFailure;
