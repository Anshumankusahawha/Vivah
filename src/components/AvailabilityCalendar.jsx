import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaChevronLeft, FaChevronRight, FaCalendarAlt, FaCheckCircle, FaTimesCircle, FaLock } from "react-icons/fa";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Helper to convert Date to YYYY-MM-DD
const formatDateKey = (year, month, day) => {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
};

const AvailabilityCalendar = ({
  vendorId,
  selectedDate = "",
  onDateSelect,
  unavailableDates: externalUnavailableDates,
  readOnly = false,
}) => {
  const today = new Date();
  const todayKey = formatDateKey(today.getFullYear(), today.getMonth(), today.getDate());

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [unavailableDates, setUnavailableDates] = useState(externalUnavailableDates || []);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (externalUnavailableDates) {
      setUnavailableDates(externalUnavailableDates);
    } else if (vendorId) {
      fetchUnavailableDates();
    }
  }, [vendorId, externalUnavailableDates]);

  const fetchUnavailableDates = async () => {
    if (!vendorId) return;
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/bookings/unavailable-dates/${vendorId}`);
      if (res.data.success) {
        setUnavailableDates(res.data.dates || []);
      }
    } catch (err) {
      console.error("Error fetching unavailable dates:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  // Calendar matrix calculation
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const calendarCells = [];
  // Empty padding cells before 1st of month
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarCells.push(null);
  }
  // Days of month
  for (let day = 1; day <= daysInMonth; day++) {
    calendarCells.push(day);
  }

  const handleDayClick = (day) => {
    if (!day || readOnly) return;
    const dateKey = formatDateKey(currentYear, currentMonth, day);

    if (dateKey < todayKey) {
      return; // Cannot select past date
    }

    const isBooked = unavailableDates.includes(dateKey);
    if (onDateSelect) {
      onDateSelect(dateKey, !isBooked);
    }
  };

  const isSelectedDateBooked = selectedDate ? unavailableDates.includes(selectedDate) : false;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-gray-100 space-y-4">
      {/* Calendar Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2">
          <FaCalendarAlt className="text-pink-600 text-lg" />
          <h3 className="font-extrabold text-gray-900 text-base">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h3>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-2 rounded-xl bg-gray-50 hover:bg-pink-50 hover:text-pink-600 border border-gray-200 text-gray-600 transition"
            title="Previous Month"
          >
            <FaChevronLeft className="text-xs" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-2 rounded-xl bg-gray-50 hover:bg-pink-50 hover:text-pink-600 border border-gray-200 text-gray-600 transition"
            title="Next Month"
          >
            <FaChevronRight className="text-xs" />
          </button>
        </div>
      </div>

      {loading && (
        <div className="text-xs text-center py-2 text-pink-600 font-medium animate-pulse">
          Checking availability...
        </div>
      )}

      {/* Days of Week Row */}
      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider">
        {DAYS_OF_WEEK.map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {calendarCells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="h-10 sm:h-12 rounded-xl bg-transparent" />;
          }

          const dateKey = formatDateKey(currentYear, currentMonth, day);
          const isPast = dateKey < todayKey;
          const isBooked = unavailableDates.includes(dateKey);
          const isSelected = selectedDate === dateKey;

          let cellStyle = "bg-emerald-50/70 text-emerald-900 border-emerald-200 hover:bg-emerald-100 hover:border-emerald-400 cursor-pointer";
          let badge = <span className="text-[9px] font-extrabold text-emerald-600 block">✓ Free</span>;

          if (isPast) {
            cellStyle = "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed opacity-60";
            badge = <span className="text-[9px] font-medium text-gray-400 block">Past</span>;
          } else if (isBooked) {
            cellStyle = "bg-rose-50 text-rose-800 border-rose-200 cursor-not-allowed opacity-90";
            badge = <span className="text-[9px] font-extrabold text-rose-600 block">❌ Booked</span>;
          }

          if (isSelected) {
            cellStyle += " ring-2 ring-pink-600 ring-offset-2 font-black shadow-md";
          }

          return (
            <button
              key={dateKey}
              type="button"
              disabled={isPast || readOnly}
              onClick={() => handleDayClick(day)}
              className={`h-11 sm:h-13 rounded-2xl border flex flex-col items-center justify-center transition p-1 text-xs ${cellStyle}`}
            >
              <span className="font-bold text-sm leading-none">{day}</span>
              {badge}
            </button>
          );
        })}
      </div>

      {/* Legend & Availability Status Callout */}
      <div className="pt-3 border-t border-gray-100 space-y-3">
        <div className="flex items-center justify-between text-xs text-gray-600 font-medium">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-700 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> ✓ Available
            </span>
            <span className="flex items-center gap-1 text-rose-700 font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span> ❌ Already Booked
            </span>
            <span className="flex items-center gap-1 text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-300 inline-block"></span> Disabled (Past)
            </span>
          </div>
        </div>

        {/* Dynamic Status Alert Box for Selected Date */}
        {selectedDate && !readOnly && (
          <div
            className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-center justify-between gap-3 ${
              isSelectedDateBooked
                ? "bg-rose-50 text-rose-800 border-rose-200"
                : "bg-emerald-50 text-emerald-900 border-emerald-200"
            }`}
          >
            <div className="flex items-center gap-2">
              {isSelectedDateBooked ? (
                <FaTimesCircle className="text-rose-600 text-lg shrink-0" />
              ) : (
                <FaCheckCircle className="text-emerald-600 text-lg shrink-0" />
              )}
              <div>
                <span className="font-bold block text-sm">
                  {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-IN", {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
                <span>
                  {isSelectedDateBooked
                    ? "❌ Not Available — Vendor is already booked on this date."
                    : "✓ Available — You can proceed with booking!"}
                </span>
              </div>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider shrink-0 ${
                isSelectedDateBooked
                  ? "bg-rose-100 text-rose-800"
                  : "bg-emerald-100 text-emerald-800"
              }`}
            >
              {isSelectedDateBooked ? "Booked" : "Available"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AvailabilityCalendar;
