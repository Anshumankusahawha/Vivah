import React, { useRef } from "react";
import { FaTimes, FaPrint, FaCheckCircle, FaCrown, FaCalendarAlt, FaCreditCard, FaUser, FaBuilding, FaHashtag, FaMoneyBillWave } from "react-icons/fa";

const PaymentReceiptModal = ({ booking, payment, onClose }) => {
  const receiptRef = useRef();

  if (!booking && !payment) return null;

  const handlePrint = () => {
    window.print();
  };

  const totalAmount = booking?.totalAmount || booking?.service?.price || payment?.totalAmount || 0;
  const advanceAmount = booking?.advanceAmount || payment?.advanceAmount || 500;
  const remainingAmount = booking?.remainingAmount || payment?.remainingAmount || (totalAmount - advanceAmount);
  const transactionId = booking?.paymentId || payment?.transactionId || payment?.razorpayPaymentId || "N/A";
  const paymentDate = payment?.paymentDate ? new Date(payment.paymentDate).toLocaleDateString("en-IN", {
    year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
  }) : new Date().toLocaleDateString("en-IN");
  const paymentMethod = payment?.paymentMethod || "Razorpay Online (UPI/Card/Netbanking)";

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
                Official Advance Payment Receipt
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">Transaction ID</span>
              <span className="text-sm font-mono font-black text-pink-600">
                {transactionId}
              </span>
              <span className="text-xs text-gray-400 block mt-1">
                Date: {paymentDate}
              </span>
            </div>
          </div>

          {/* Success Banner */}
          <div className="bg-emerald-50 text-emerald-900 border border-emerald-200 p-5 rounded-2xl mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FaCheckCircle className="text-3xl text-emerald-600 shrink-0" />
              <div>
                <h4 className="font-extrabold text-base">Advance Payment Received</h4>
                <p className="text-xs text-emerald-700 font-medium">
                  Your advance amount has been securely processed via {paymentMethod}.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold bg-emerald-600 text-white px-3 py-1.5 rounded-full uppercase tracking-wider">
              SUCCESSFUL
            </span>
          </div>

          {/* Payment Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-5 rounded-2xl border border-gray-100 mb-6 text-sm">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase block mb-1">Customer Name</span>
              <p className="font-bold text-gray-900 flex items-center gap-1.5">
                <FaUser className="text-pink-500 text-xs" /> {booking?.customerName || "Customer"}
              </p>
              <span className="text-xs text-gray-500 block mt-0.5">{booking?.customerEmail}</span>
            </div>

            <div>
              <span className="text-xs font-bold text-gray-400 uppercase block mb-1">Service Vendor</span>
              <p className="font-bold text-gray-900 flex items-center gap-1.5">
                <FaBuilding className="text-purple-500 text-xs" /> {booking?.vendor?.name || "Verified Vendor"}
              </p>
              <span className="text-xs text-gray-500 block mt-0.5">{booking?.vendor?.phone}</span>
            </div>

            <div className="sm:col-span-2 pt-2 border-t border-gray-200/60 flex flex-wrap justify-between items-center text-xs">
              <span className="flex items-center gap-1 text-gray-600">
                <FaHashtag className="text-pink-500" /> Booking Ref: <strong>#VIV-{booking?._id?.substring(0, 8).toUpperCase()}</strong>
              </span>
              <span className="flex items-center gap-1 text-gray-600">
                <FaCreditCard className="text-blue-500" /> Method: <strong>{paymentMethod}</strong>
              </span>
            </div>
          </div>

          {/* Financial Breakdown Table */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden mb-6">
            <div className="bg-gray-100 px-5 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider grid grid-cols-3">
              <span>Payment Details</span>
              <span className="text-center">Type</span>
              <span className="text-right">Amount</span>
            </div>

            <div className="divide-y divide-gray-100 text-sm">
              <div className="px-5 py-3.5 grid grid-cols-3 items-center">
                <div>
                  <span className="font-bold text-gray-900 block">{booking?.service?.title || "Wedding Service"}</span>
                  <span className="text-[11px] text-gray-500">Base Package</span>
                </div>
                <span className="text-center text-xs font-semibold text-gray-500">Base Price</span>
                <span className="text-right font-bold text-gray-900">₹{Number(booking?.basePrice || booking?.service?.price || 0).toLocaleString("en-IN")}</span>
              </div>

              {booking?.selectedOptions && booking.selectedOptions.length > 0 && (
                <div className="px-5 py-3 bg-pink-50/40 space-y-1.5">
                  <span className="text-[10px] font-bold text-pink-600 uppercase tracking-wider block">Selected Add-on Options:</span>
                  {booking.selectedOptions.map((opt, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs text-gray-700 pl-2 border-l-2 border-pink-400">
                      <span>✓ {opt.name}</span>
                      <span className="font-bold text-pink-600">+₹{Number(opt.price).toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="px-5 py-3 grid grid-cols-3 items-center bg-gray-50 font-extrabold text-gray-900">
                <span>Final Service Total</span>
                <span className="text-center text-xs font-bold text-gray-500">Calculated</span>
                <span className="text-right text-pink-600 text-base">₹{Number(totalAmount).toLocaleString("en-IN")}</span>
              </div>

              <div className="px-5 py-3.5 grid grid-cols-3 items-center bg-emerald-50/50">
                <div>
                  <span className="font-extrabold text-emerald-700">Advance Paid Online</span>
                  <span className="text-xs text-emerald-600 block">Via Razorpay</span>
                </div>
                <span className="text-center text-xs font-bold text-emerald-700 uppercase bg-emerald-100 px-2 py-0.5 rounded-full justify-self-center">
                  ONLINE PAID
                </span>
                <span className="text-right font-black text-emerald-600 text-base">₹{Number(advanceAmount).toLocaleString("en-IN")}</span>
              </div>

              <div className="px-5 py-3.5 grid grid-cols-3 items-center bg-amber-50/40">
                <div>
                  <span className="font-bold text-amber-900">Remaining Balance</span>
                  <span className="text-xs text-amber-600 block">Due after service</span>
                </div>
                <span className="text-center text-xs font-bold text-amber-700 uppercase bg-amber-100 px-2 py-0.5 rounded-full justify-self-center">
                  OFFLINE PAYMENT
                </span>
                <span className="text-right font-black text-amber-700 text-base">₹{Number(remainingAmount).toLocaleString("en-IN")}</span>
              </div>
            </div>
          </div>

          {/* Important Offline Notice */}
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 text-xs text-amber-900 mb-6 flex items-start gap-2.5">
            <FaMoneyBillWave className="text-lg text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-bold mb-0.5">Important Offline Payment Notice</h5>
              <p>
                The remaining balance of <strong>₹{Number(remainingAmount).toLocaleString("en-IN")}</strong> is to be paid directly to the vendor offline upon successful completion of the wedding service.
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 italic">
            This receipt confirms your online advance payment for booking with Vivah Weddings.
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
            <FaPrint /> Print / Save Payment Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentReceiptModal;
