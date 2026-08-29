import React, { useEffect, useState } from "react";
import axios from "axios";
import VendorLayout from "../../components/Vendor/VendorLayout";
import StatsCard from "../../components/Vendor/StatsCard";
import BookingTable from "../../components/Vendor/BookingTable";
import AvailabilityCalendar from "../../components/AvailabilityCalendar";
import { useVendorAuth } from "../../context/VendorAuthContext";
import { Link } from "react-router-dom";
import {
  FaBoxOpen,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaClock,
  FaTimesCircle,
  FaCheckCircle,
  FaPlusCircle,
  FaList,
  FaUserCircle,
  FaChartLine,
  FaExclamationTriangle,
  FaShieldAlt,
  FaUserEdit,
  FaCheck,
} from "react-icons/fa";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#10b981", "#f59e0b", "#ef4444", "#6b7280"];

const VendorDashboard = () => {
  const { vendor: authVendor } = useVendorAuth();
  const [analytics, setAnalytics] = useState(null);
  const [vendorData, setVendorData] = useState(null);
  const [completion, setCompletion] = useState({ percentage: 0, checklist: [] });
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("vendorToken") || localStorage.getItem("token");

  useEffect(() => {
    fetchAnalytics();
    fetchVendorProfileData();
  }, [token]);

  const fetchAnalytics = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/bookings/vendor/analytics", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setAnalytics(res.data.analytics);
      }
    } catch (error) {
      console.error("Vendor analytics error:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchVendorProfileData = async () => {
    if (!token) return;
    try {
      const res = await axios.get("http://localhost:5000/api/vendor/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setVendorData(res.data.vendor);
        setCompletion(res.data.completion || { percentage: 0, checklist: [] });
      }
    } catch (error) {
      console.error("Fetch vendor profile error:", error);
    }
  };

  const currentVendor = vendorData || authVendor;
  const verificationStatus = currentVendor?.verificationStatus || "Pending";

  const statusPieData = analytics
    ? [
        { name: "Accepted", value: analytics.acceptedBookings },
        { name: "Pending", value: analytics.pendingBookings },
        { name: "Rejected", value: analytics.rejectedBookings },
        { name: "Cancelled", value: analytics.cancelledBookings },
      ].filter((item) => item.value > 0)
    : [];

  return (
    <VendorLayout>
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 text-white rounded-3xl p-8 mb-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold tracking-tight">
            Welcome back, {currentVendor?.businessName || currentVendor?.name || "Partner"} 👋
          </h1>
          <p className="mt-2 text-pink-100 text-sm max-w-xl">
            Here is an overview of your wedding service listings, booking requests, and verification credentials.
          </p>
        </div>

        <Link
          to="/vendor/edit-profile"
          className="relative z-10 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 font-bold px-5 py-2.5 rounded-2xl text-xs transition flex items-center gap-2 shrink-0"
        >
          <FaUserEdit /> Edit Vendor Profile
        </Link>
      </div>

      {/* Admin Verification Status Banner */}
      <div className="mb-8">
        {verificationStatus === "Verified" && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-5 text-emerald-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-xl shrink-0 shadow-md">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-extrabold text-base flex items-center gap-2 text-emerald-900">
                  Verified Vendor Account <span className="bg-emerald-600 text-white text-[10px] px-2 py-0.5 rounded-full uppercase">Active Badge ✓</span>
                </h3>
                <p className="text-xs text-emerald-700 mt-0.5">
                  Your business credentials have been verified by Admin. The <strong>✓ Verified Vendor</strong> badge is displayed on your services and public profile!
                </p>
              </div>
            </div>
          </div>
        )}

        {verificationStatus === "Under Review" && (
          <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 text-blue-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl shrink-0 shadow-md">
                <FaClock />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-blue-900">Account Under Review ⏳</h3>
                <p className="text-xs text-blue-700 mt-0.5">
                  Your verification documents have been submitted and are currently being reviewed by our Admin team.
                </p>
              </div>
            </div>
          </div>
        )}

        {verificationStatus === "Pending" && (
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center text-xl shrink-0 shadow-md">
                <FaExclamationTriangle />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-amber-900">Verification Pending ⚠️</h3>
                <p className="text-xs text-amber-800 mt-0.5">
                  Upload your business proof, Aadhaar, PAN, or GST details to get your official <strong>✓ Verified Vendor</strong> badge.
                </p>
              </div>
            </div>
            <Link
              to="/vendor/edit-profile"
              className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shrink-0 shadow-sm"
            >
              Upload Documents →
            </Link>
          </div>
        )}

        {verificationStatus === "Rejected" && (
          <div className="bg-rose-50 border border-rose-200 rounded-3xl p-5 text-rose-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center text-xl shrink-0 shadow-md">
                <FaTimesCircle />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-rose-900">Verification Rejected ❌</h3>
                <p className="text-xs text-rose-700 mt-0.5">
                  <strong>Reason:</strong> {currentVendor?.rejectionReason || "Uploaded proof document could not be validated. Please re-upload clear proof."}
                </p>
              </div>
            </div>
            <Link
              to="/vendor/edit-profile"
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shrink-0 shadow-sm"
            >
              Resubmit Details →
            </Link>
          </div>
        )}
      </div>

      {/* Profile Completion Checklist & Progress Widget */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4 mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
              <FaShieldAlt className="text-pink-600" /> Vendor Profile Completion: {completion.percentage}%
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Complete your profile and upload verification credentials to build trust and increase customer bookings.
            </p>
          </div>

          <Link
            to="/vendor/edit-profile"
            className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition shadow-md shadow-pink-200 shrink-0"
          >
            Complete Profile →
          </Link>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-100 rounded-full h-3 mb-6 overflow-hidden">
          <div
            className={`h-full transition-all duration-700 rounded-full ${
              completion.percentage >= 80 ? "bg-emerald-500" : completion.percentage >= 50 ? "bg-amber-500" : "bg-rose-500"
            }`}
            style={{ width: `${completion.percentage}%` }}
          />
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
          {completion.checklist?.map((item) => (
            <div
              key={item.key}
              className={`p-3 rounded-2xl border flex items-center gap-2 transition ${
                item.completed
                  ? "bg-emerald-50/60 border-emerald-200 text-emerald-800"
                  : "bg-gray-50 border-gray-200 text-gray-400"
              }`}
            >
              {item.completed ? (
                <FaCheck className="text-emerald-600 shrink-0" />
              ) : (
                <span className="w-3.5 h-3.5 rounded-full border border-gray-300 inline-block shrink-0" />
              )}
              <span className="font-semibold truncate">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5 mb-8">
        <StatsCard
          title="Total Services"
          value={analytics ? analytics.totalServices : "..."}
          icon={<FaBoxOpen />}
          color="text-pink-600"
        />
        <StatsCard
          title="Total Bookings"
          value={analytics ? analytics.totalBookings : "..."}
          icon={<FaCalendarCheck />}
          color="text-blue-600"
        />
        <StatsCard
          title="Accepted"
          value={analytics ? analytics.acceptedBookings : "..."}
          icon={<FaCheckCircle />}
          color="text-emerald-600"
        />
        <StatsCard
          title="Pending"
          value={analytics ? analytics.pendingBookings : "..."}
          icon={<FaClock />}
          color="text-amber-500"
        />
        <StatsCard
          title="Rejected"
          value={analytics ? analytics.rejectedBookings : "..."}
          icon={<FaTimesCircle />}
          color="text-rose-600"
        />
        <StatsCard
          title="Total Revenue"
          value={analytics ? `₹${Number(analytics.totalRevenue).toLocaleString("en-IN")}` : "..."}
          icon={<FaMoneyBillWave />}
          color="text-purple-600"
        />
      </div>

      {/* Recharts Analytics Visualization Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        {/* Monthly Performance Chart */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <FaChartLine className="text-pink-600" /> Booking Performance & Revenue
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Monthly breakdown of received bookings</p>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.monthlyData || []}>
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#ffffff", borderRadius: "12px", border: "1px solid #f3f4f6", boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" }}
                />
                <Legend />
                <Bar dataKey="bookings" fill="#db2777" radius={[6, 6, 0, 0]} name="Bookings" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Status Breakdown</h3>
            <p className="text-xs text-gray-500 mb-4">Distribution of all booking requests</p>
          </div>

          <div className="h-56 w-full flex items-center justify-center">
            {statusPieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-center text-gray-400 text-xs py-10">No status data yet</div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 text-xs">
            <span className="flex items-center gap-1.5 text-gray-600 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> Accepted</span>
            <span className="flex items-center gap-1.5 text-gray-600 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> Pending</span>
            <span className="flex items-center gap-1.5 text-gray-600 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span> Rejected</span>
            <span className="flex items-center gap-1.5 text-gray-600 font-medium"><span className="w-2.5 h-2.5 rounded-full bg-gray-500 inline-block"></span> Cancelled</span>
          </div>
        </div>
      </div>

      {/* My Booking Availability Calendar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
              <FaCalendarCheck className="text-pink-600" /> My Booking Availability & Reserved Dates
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Dates highlighted in red (❌) represent accepted/confirmed bookings where you are unavailable for additional bookings.
            </p>
          </div>
        </div>
        <AvailabilityCalendar vendorId={currentVendor?._id || authVendor?._id} readOnly={true} />
      </div>

      {/* Quick Actions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <Link
          to="/vendor/add-service"
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition duration-300 group"
        >
          <FaPlusCircle className="text-3xl text-pink-600 mb-3 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-gray-900">Add New Service</h3>
          <p className="text-gray-500 text-xs mt-1">Publish new wedding packages</p>
        </Link>

        <Link
          to="/vendor/services"
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition duration-300 group"
        >
          <FaList className="text-3xl text-blue-600 mb-3 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-gray-900">My Services</h3>
          <p className="text-gray-500 text-xs mt-1">Edit & manage listings</p>
        </Link>

        <Link
          to="/vendor/bookings"
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition duration-300 group"
        >
          <FaCalendarCheck className="text-3xl text-amber-500 mb-3 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-gray-900">Booking Requests</h3>
          <p className="text-gray-500 text-xs mt-1">Accept or reject customer orders</p>
        </Link>

        <Link
          to="/vendor/edit-profile"
          className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition duration-300 group"
        >
          <FaUserCircle className="text-3xl text-emerald-600 mb-3 group-hover:scale-110 transition" />
          <h3 className="text-lg font-bold text-gray-900">Edit Vendor Profile</h3>
          <p className="text-gray-500 text-xs mt-1">Update profile & verification docs</p>
        </Link>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Booking Requests</h3>
        <BookingTable />
      </div>
    </VendorLayout>
  );
};

export default VendorDashboard;