import React, { useState, useEffect } from "react";
import axios from "axios";
import { useToast } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle, FaLayerGroup, FaCalendarCheck } from "react-icons/fa";

const BookingModal = ({
  serviceId,
  vendorId,
  selectedOptions = [],
  basePrice = 0,
  totalAmount = 0,
  onSuccess,
  selectedEventDate = "",
  onDateChange,
}) => {
  const todayStr = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    eventDate: selectedEventDate || "",
    address: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [availabilityChecking, setAvailabilityChecking] = useState(false);
  const [isAvailable, setIsAvailable] = useState(null);
  const [availabilityMsg, setAvailabilityMsg] = useState("");

  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedEventDate) {
      setForm((prev) => ({ ...prev, eventDate: selectedEventDate }));
    }
  }, [selectedEventDate]);

  useEffect(() => {
    if (form.eventDate && vendorId) {
      checkAvailability(form.eventDate);
    } else {
      setIsAvailable(null);
      setAvailabilityMsg("");
    }
  }, [form.eventDate, vendorId]);

  const checkAvailability = async (dateStr) => {
    if (!vendorId || !dateStr) return;
    if (dateStr < todayStr) {
      setIsAvailable(false);
      setAvailabilityMsg("Past dates cannot be selected.");
      return;
    }

    try {
      setAvailabilityChecking(true);
      const res = await axios.get(`http://localhost:5000/api/bookings/availability/${vendorId}?date=${dateStr}`);
      if (res.data.success) {
        setIsAvailable(res.data.available);
        setAvailabilityMsg(res.data.message || (res.data.available ? "Available" : "Vendor is already booked for this date"));
      }
    } catch (err) {
      console.error("Check availability error:", err);
    } finally {
      setAvailabilityChecking(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });

    if (name === "eventDate" && onDateChange) {
      onDateChange(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      showToast("Please log in as a customer to submit a booking request", "warning");
      navigate("/login");
      return;
    }

    if (!form.customerName || !form.customerEmail || !form.customerPhone || !form.eventDate || !form.address) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    if (form.eventDate < todayStr) {
      showToast("Event date cannot be in the past", "error");
      return;
    }

    if (isAvailable === false) {
      showToast("Vendor is already booked on this date. Please select another event date.", "error");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        serviceId,
        ...form,
        selectedOptions: selectedOptions.map((opt) => ({
          optionId: opt._id || undefined,
          name: opt.name,
          price: Number(opt.price),
          image: opt.image || "",
          description: opt.description || "",
        })),
      };

      const res = await axios.post(
        "http://localhost:5000/api/bookings",
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.success) {
        showToast("Booking Request Sent Successfully! Check My Bookings for updates.", "success");
        if (onSuccess) onSuccess();
      }
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Failed to send booking request";
      showToast(msg, "error");
      if (error.response?.status === 409) {
        setIsAvailable(false);
        setAvailabilityMsg(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const optionsTotal = selectedOptions.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const calculatedTotal = totalAmount || (basePrice + optionsTotal);

  return (
    <form onSubmit={handleSubmit} className="space-y-5 mt-6 bg-gray-50 p-6 sm:p-8 rounded-3xl border border-gray-200">
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <div>
          <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            <FaCalendarCheck className="text-pink-600" /> Book This Service
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">Submit your booking request with selected add-ons.</p>
        </div>

        <div className="text-right">
          <span className="text-xs text-gray-400 font-medium block">Total Booking Amount</span>
          <span className="text-2xl font-black text-pink-600">
            ₹{Number(calculatedTotal).toLocaleString("en-IN")}
          </span>
        </div>
      </div>

      {/* Selected Add-ons Summary Box */}
      {selectedOptions.length > 0 ? (
        <div className="bg-white p-4 rounded-2xl border border-pink-100 space-y-2">
          <h4 className="text-xs font-bold text-pink-700 uppercase tracking-wider flex items-center gap-1.5">
            <FaLayerGroup className="text-pink-600" /> Selected Add-on Options ({selectedOptions.length})
          </h4>
          <div className="divide-y divide-gray-100 text-xs">
            <div className="py-1.5 flex justify-between text-gray-600 font-medium">
              <span>Base Service Package</span>
              <span className="font-bold text-gray-900">₹{Number(basePrice).toLocaleString("en-IN")}</span>
            </div>
            {selectedOptions.map((opt, idx) => (
              <div key={idx} className="py-1.5 flex justify-between items-center text-gray-700">
                <span className="flex items-center gap-1.5 font-semibold">
                  <FaCheckCircle className="text-emerald-500 text-xs shrink-0" /> {opt.name}
                </span>
                <span className="font-bold text-pink-600">+₹{Number(opt.price).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white p-3 rounded-2xl border border-gray-200 text-xs text-gray-500 flex items-center justify-between">
          <span>Standard Base Service (No extra add-ons selected)</span>
          <span className="font-bold text-gray-900">₹{Number(basePrice).toLocaleString("en-IN")}</span>
        </div>
      )}

      {/* Customer Form Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Your Full Name *</label>
          <input
            name="customerName"
            placeholder="e.g. Anshuman Kushwaha"
            value={form.customerName}
            onChange={handleChange}
            required
            className="border border-gray-300 w-full p-3 rounded-xl bg-white focus:outline-none focus:border-pink-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Email Address *</label>
          <input
            type="email"
            name="customerEmail"
            placeholder="e.g. customer@example.com"
            value={form.customerEmail}
            onChange={handleChange}
            required
            className="border border-gray-300 w-full p-3 rounded-xl bg-white focus:outline-none focus:border-pink-500 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Phone Number *</label>
          <input
            type="tel"
            name="customerPhone"
            placeholder="e.g. +91 9876543210"
            value={form.customerPhone}
            onChange={handleChange}
            required
            className="border border-gray-300 w-full p-3 rounded-xl bg-white focus:outline-none focus:border-pink-500 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Event Date *</label>
          <input
            type="date"
            name="eventDate"
            min={todayStr}
            value={form.eventDate}
            onChange={handleChange}
            required
            className={`border w-full p-3 rounded-xl bg-white focus:outline-none text-sm transition ${
              isAvailable === false
                ? "border-rose-500 text-rose-700 bg-rose-50/50"
                : isAvailable === true
                ? "border-emerald-500 text-emerald-900 bg-emerald-50/30"
                : "border-gray-300 focus:border-pink-500"
            }`}
          />

          {/* Live Availability Status Indicator */}
          {form.eventDate && (
            <div className="mt-2 text-xs font-bold">
              {availabilityChecking ? (
                <span className="text-gray-400 font-normal">Checking vendor availability...</span>
              ) : isAvailable === true ? (
                <span className="text-emerald-600 flex items-center gap-1">
                  <FaCheckCircle /> ✓ Available for this date
                </span>
              ) : isAvailable === false ? (
                <span className="text-rose-600 flex items-center gap-1">
                  <FaTimesCircle /> ❌ {availabilityMsg || "Not Available — Vendor is already booked for this date"}
                </span>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Event Venue / Address *</label>
        <textarea
          name="address"
          placeholder="Complete venue address where service is required *"
          value={form.address}
          onChange={handleChange}
          rows="2"
          required
          className="border border-gray-300 w-full p-3 rounded-xl bg-white focus:outline-none focus:border-pink-500 text-sm resize-none"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Additional Requirements (Optional)</label>
        <textarea
          name="message"
          placeholder="Any special instructions for the vendor..."
          value={form.message}
          onChange={handleChange}
          rows="2"
          className="border border-gray-300 w-full p-3 rounded-xl bg-white focus:outline-none focus:border-pink-500 text-sm resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading || isAvailable === false}
        className={`font-bold py-3.5 px-6 rounded-xl w-full transition shadow-lg text-sm flex items-center justify-center gap-2 ${
          isAvailable === false
            ? "bg-gray-300 text-gray-500 cursor-not-allowed shadow-none"
            : "bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-700 hover:to-rose-600 text-white shadow-pink-200 disabled:opacity-50"
        }`}
      >
        {loading ? (
          "Sending Request..."
        ) : isAvailable === false ? (
          "❌ Vendor Unavailable for Selected Date"
        ) : (
          `Confirm Booking Request — ₹${Number(calculatedTotal).toLocaleString("en-IN")}`
        )}
      </button>
    </form>
  );
};

export default BookingModal;