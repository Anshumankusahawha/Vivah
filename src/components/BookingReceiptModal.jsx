import React, { useRef } from "react";
import { FaTimes, FaPrint, FaCheckCircle, FaCrown, FaCalendarAlt, FaMapMarkerAlt, FaUser, FaPhone, FaEnvelope, FaBuilding, FaHashtag, FaMoneyBillWave } from "react-icons/fa";

const BookingReceiptModal = ({ booking, onClose }) => {
  const receiptRef = useRef();

  if (!booking) return null;

  const handlePrint = () => {
    window.print();
  };

  const totalPrice = booking.totalAmount || booking.service?.price || 0;
  const advancePaid = booking.advancePaid ? (booking.advanceAmount || 500) : 0;
  const remainingAmount = booking.advancePaid ? (booking.remainingAmount || (totalPrice - advancePaid)) : totalPrice;
  const transactionId = booking.paymentId || "N/A";
  const bookingDate = new Date(booking.createdAt).toLocaleDateString("en-IN");
  const eventDateStr = new Date(booking.eventDate).toLocaleDateString("en-IN", {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition print:hidden"
        >
          <FaTimes className="text-xl" />
        </button>

        {/* Printable Area */}
        <div ref={receiptRef} className="print:p-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-6 mb-6">
            <div>
              <h2 className="text-3xl font-black text-pink-600 flex items-center gap-2">
                Vivah <FaCrown className="text-amber-400 text-xl" />
              </h2>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">
                Official Booking Confirmation Receipt
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Booking ID</span>
              <span className="text-sm font-mono font-bold text-gray-800">
                #VIV-{booking._id?.substring(0, 8).toUpperCase()}
              </span>
              <span className="text-xs text-gray-400 block mt-1">
                Booking Date: {bookingDate}
              </span>
            </div>
          </div>

          {/* Status Banner */}
          <div className={`p-4 rounded-2xl mb-6 flex items-center justify-between ${
            booking.status === "Advance Paid" || booking.status === "Accepted"
              ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
              : booking.status === "Pending"
              ? "bg-amber-50 text-amber-900 border border-amber-200"
              : "bg-rose-50 text-rose-900 border border-rose-200"
          }`}>
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-2xl text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Booking Status: {booking.status}</h4>
                <p className="text-xs text-emerald-700">
                  {booking.status === "Advance Paid"
                    ? "Advance payment confirmed. Service slot reserved."
                    : booking.status === "Accepted"
                    ? "Booking accepted by vendor. Advance payment pending."
                    : `Status: ${booking.status}`}
                </p>
              </div>
            </div>

            <span className="text-xs font-bold uppercase px-3 py-1 bg-white/90 rounded-full shadow-sm">
              Payment: {booking.paymentStatus || "Not Paid"}
            </span>
          </div>

          {/* Customer & Vendor Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gray-50 p-5 rounded-2xl border border-gray-100 mb-6">
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <FaUser className="text-pink-500" /> Customer Information
              </h4>
              <p className="font-bold text-gray-900 text-sm">{booking.customerName}</p>
              <p className="text-xs text-gray-600 mt-1 flex items-center gap-1"><FaEnvelope className="text-gray-400" /> {booking.customerEmail}</p>
              <p className="text-xs text-gray-600 mt-0.5 flex items-center gap-1"><FaPhone className="text-gray-400" /> {booking.customerPhone}</p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <FaBuilding className="text-purple-500" /> Vendor Information
              </h4>
              <p className="font-bold text-gray-900 text-sm">{booking.vendor?.name || "Verified Vendor"}</p>
              <p className="text-xs text-gray-600 mt-1 flex items-center gap-1"><FaPhone className="text-gray-400" /> {booking.vendor?.phone || "N/A"}</p>
              <p className="text-xs text-gray-600 mt-0.5 flex items-center gap-1"><FaEnvelope className="text-gray-400" /> {booking.vendor?.email || "N/A"}</p>
            </div>
          </div>

          {/* Event Schedule & Venue */}
          <div className="bg-pink-50/50 p-4 rounded-2xl border border-pink-100 mb-6 text-xs text-gray-700">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="font-bold text-gray-900 flex items-center gap-1.5 text-sm">
                <FaCalendarAlt className="text-pink-600" /> Event Date: {eventDateStr}
              </span>
              {transactionId !== "N/A" && (
                <span className="font-mono bg-pink-100 text-pink-700 px-2.5 py-0.5 rounded-full text-xs font-bold">
                  Txn ID: {transactionId}
                </span>
              )}
            </div>
            <p className="text-gray-600 flex items-start gap-1">
              <FaMapMarkerAlt className="text-pink-500 mt-0.5 shrink-0" /> <strong>Venue:</strong> {booking.address}
            </p>
          </div>

          {/* Service & Payment Breakdown */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden mb-6">
            <div className="bg-gray-100 px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider flex justify-between">
              <span>Service Details & Selected Add-ons</span>
              <span>Amount</span>
            </div>

            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <div>
                <h3 className="font-bold text-gray-900 text-base">{booking.service?.title || "Wedding Service"}</h3>
                <p className="text-xs text-gray-500 mt-0.5">Category: {booking.service?.category || "General"} • City: {booking.service?.city || "Local"}</p>
              </div>
              <span className="text-base font-bold text-gray-900">
                ₹{Number(booking.basePrice || booking.service?.price || 0).toLocaleString("en-IN")}
              </span>
            </div>

            {/* Selected Options Rows */}
            {booking.selectedOptions && booking.selectedOptions.length > 0 && (
              <div className="p-4 bg-white space-y-2 border-b border-gray-100">
                <span className="text-[10px] font-bold text-pink-600 uppercase tracking-wider block mb-1">Itemized Selected Options:</span>
                {booking.selectedOptions.map((opt, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs text-gray-700 font-medium pl-2 border-l-2 border-pink-400 py-0.5">
                    <span>✓ {opt.name}</span>
                    <span className="font-bold text-pink-600">+₹{Number(opt.price).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Payment Summary rows */}
            <div className="bg-gray-50 p-4 space-y-2 text-sm border-t border-gray-100">
              <div className="flex justify-between text-gray-900 font-extrabold text-base">
                <span>Total Service Price</span>
                <span className="text-pink-600">₹{Number(totalPrice).toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between text-emerald-700 font-bold pt-2 border-t border-gray-200">
                <span>Advance Paid (Online via Razorpay)</span>
                <span>₹{Number(advancePaid).toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between text-amber-800 font-bold">
                <span>Remaining Amount (To be paid Offline)</span>
                <span className="text-base font-extrabold text-amber-700">₹{Number(remainingAmount).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          {/* Offline Notice */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-900 mb-6 flex items-start gap-2.5">
            <FaMoneyBillWave className="text-lg text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold mb-0.5">Offline Balance Payment Note</h5>
              <p>
                The advance amount of <strong>₹{Number(advancePaid).toLocaleString("en-IN")}</strong> is paid online. The remaining <strong>₹{Number(remainingAmount).toLocaleString("en-IN")}</strong> will be collected directly by the vendor in cash/offline upon service completion.
              </p>
            </div>
          </div>

          {/* Footer Note */}
          <p className="text-center text-xs text-gray-400 italic">
            Thank you for using Vivah Weddings! For support, email support@vivah.com
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-gray-100 print:hidden">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold transition"
          >
            Close
          </button>
          <button
            onClick={handlePrint}
            className="px-6 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold flex items-center gap-2 transition shadow-md shadow-pink-200"
          >
            <FaPrint /> Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingReceiptModal;
