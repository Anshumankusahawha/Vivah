import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import {
  FaUsers,
  FaStore,
  FaBoxOpen,
  FaBookmark,
  FaMoneyBillWave,
  FaShieldAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaFileAlt,
  FaUserShield,
  FaListAlt,
  FaExternalLinkAlt,
  FaTimes,
  FaIdCard,
  FaFilePdf,
} from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [pendingVendors, setPendingVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Inspect Modal State
  const [inspectModalOpen, setInspectModalOpen] = useState(false);
  const [inspectVendor, setInspectVendor] = useState(null);
  const [inspectLoading, setInspectLoading] = useState(false);
  const [rejectionInput, setRejectionInput] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const { showToast } = useToast();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchAdminAnalytics();
    fetchPendingVendors();
  }, [token]);

  const fetchAdminAnalytics = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/analytics", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setAnalytics(res.data.analytics);
      }
    } catch (error) {
      console.error(error);
      showToast("Could not load admin analytics", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingVendors = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        const pending = (res.data.users || []).filter(
          (u) => u.role === "vendor" && (u.vendorStatus === "Pending" || u.verificationStatus !== "Verified")
        );
        setPendingVendors(pending);
      }
    } catch (error) {
      console.error("Fetch pending vendors error:", error);
    }
  };

  const handleOpenInspectModal = async (vendorId) => {
    try {
      setInspectLoading(true);
      setInspectModalOpen(true);
      const res = await axios.get(`http://localhost:5000/api/admin/vendors/${vendorId}/details`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setInspectVendor(res.data.vendor);
        setRejectionInput(res.data.vendor.rejectionReason || "");
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to fetch vendor details", "error");
    } finally {
      setInspectLoading(false);
    }
  };

  const handleVendorStatusUpdate = async (vendorId, newStatus, customReason = "") => {
    try {
      setActionLoading(true);
      const res = await axios.put(
        `http://localhost:5000/api/admin/vendors/${vendorId}/verify`,
        { status: newStatus, rejectionReason: customReason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        const actionLabel = newStatus === "Approved" || newStatus === "Verified" ? "Approved" : "Rejected";
        showToast(`Vendor ${actionLabel} successfully!`, "success");
        setPendingVendors(pendingVendors.filter((v) => v._id !== vendorId));
        setInspectModalOpen(false);
        fetchAdminAnalytics();
      }
    } catch (error) {
      console.error(error);
      showToast("Vendor status update failed", "error");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white rounded-3xl p-8 mb-8 shadow-xl">
          <div className="flex items-center gap-3">
            <FaShieldAlt className="text-4xl" />
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Vivah System Admin Panel</h1>
              <p className="text-amber-100 text-sm mt-0.5">
                Full platform control center: Manage accounts, vendor registration requests, listings & security.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8">
          <Link
            to="/admin/dashboard"
            className="px-5 py-2.5 rounded-full font-bold text-sm bg-amber-600 text-white shadow-md shadow-amber-200 shrink-0"
          >
            Dashboard Overview
          </Link>
          <Link
            to="/admin/users"
            className="px-5 py-2.5 rounded-full font-medium text-sm bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 border border-gray-200 shrink-0 transition"
          >
            Manage Users & Vendors
          </Link>
          <Link
            to="/admin/services"
            className="px-5 py-2.5 rounded-full font-medium text-sm bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 border border-gray-200 shrink-0 transition"
          >
            Manage Services
          </Link>
          <Link
            to="/admin/bookings"
            className="px-5 py-2.5 rounded-full font-medium text-sm bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 border border-gray-200 shrink-0 transition"
          >
            Manage Bookings
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl text-2xl">
              <FaUsers />
            </div>
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase block">Customers</span>
              <span className="text-2xl font-black text-gray-900">{analytics ? analytics.totalUsers : "..."}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl text-2xl">
              <FaStore />
            </div>
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase block">Vendors</span>
              <span className="text-2xl font-black text-gray-900">{analytics ? analytics.totalVendors : "..."}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-pink-50 text-pink-600 rounded-2xl text-2xl">
              <FaBoxOpen />
            </div>
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase block">Services</span>
              <span className="text-2xl font-black text-gray-900">{analytics ? analytics.totalServices : "..."}</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl text-2xl">
              <FaBookmark />
            </div>
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase block">Total Bookings</span>
              <span className="text-2xl font-black text-gray-900">{analytics ? analytics.totalBookings : "..."}</span>
            </div>
          </div>
        </div>

        {/* Pending Vendor Registration Requests Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 mb-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                <FaStore className="text-amber-600" /> Pending Vendor Registration Requests ({pendingVendors.length})
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Review and approve vendor registration requests. Pending vendors cannot log in until approved.
              </p>
            </div>

            <Link
              to="/admin/users"
              className="text-xs font-bold text-amber-600 hover:underline shrink-0"
            >
              View All Vendors →
            </Link>
          </div>

          {pendingVendors.length === 0 ? (
            <div className="p-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-gray-400 text-xs font-semibold">
              🎉 No pending vendor registration requests at this time. All vendors are processed!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Business / Owner</th>
                    <th className="py-3.5 px-4">Contact & Location</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Approval Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {pendingVendors.map((vendor) => (
                    <tr key={vendor._id} className="hover:bg-gray-50/50 transition">
                      <td className="py-4 px-4">
                        <div className="font-bold text-gray-900">{vendor.businessName || vendor.name}</div>
                        <div className="text-xs text-gray-400">Owner: {vendor.name}</div>
                      </td>

                      <td className="py-4 px-4 text-gray-600 text-xs">
                        <div>{vendor.email}</div>
                        <div className="text-gray-400">{vendor.phone || "No Phone"} • {vendor.city ? `📍 ${vendor.city}` : "India"}</div>
                      </td>

                      <td className="py-4 px-4 text-xs font-semibold text-gray-700">
                        <span className="bg-pink-50 text-pink-700 px-2.5 py-1 rounded-full font-bold">
                          {vendor.category || "Wedding Vendor"}
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <span className="bg-amber-100 text-amber-800 text-xs font-extrabold px-3 py-1 rounded-full inline-block">
                          ⏳ {vendor.vendorStatus || vendor.verificationStatus || "Pending"}
                        </span>
                      </td>

                      <td className="py-4 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleOpenInspectModal(vendor._id)}
                          className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold transition inline-flex items-center gap-1 cursor-pointer"
                        >
                          <FaFileAlt /> View Details
                        </button>

                        <button
                          disabled={actionLoading}
                          onClick={() => handleVendorStatusUpdate(vendor._id, "Approved")}
                          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold transition inline-flex items-center gap-1 shadow-sm cursor-pointer disabled:opacity-50"
                        >
                          <FaCheckCircle /> Approve
                        </button>

                        <button
                          disabled={actionLoading}
                          onClick={() => handleVendorStatusUpdate(vendor._id, "Rejected", "Application documents mismatch or invalid.")}
                          className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-extrabold transition inline-flex items-center gap-1 shadow-sm cursor-pointer disabled:opacity-50"
                        >
                          <FaTimesCircle /> Reject
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Payment Analytics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-md flex items-center justify-between">
            <div>
              <span className="text-xs text-emerald-100 font-bold uppercase block">Advance Revenue</span>
              <span className="text-2xl font-black">₹{analytics ? Number(analytics.totalAdvanceRevenue || 0).toLocaleString("en-IN") : "..."}</span>
            </div>
            <FaMoneyBillWave className="text-3xl text-emerald-300 opacity-80" />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase block">Advance Payments</span>
              <span className="text-2xl font-black text-gray-900">{analytics ? analytics.totalAdvancePayments || 0 : "..."}</span>
            </div>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">Completed</span>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase block">Successful Payments</span>
              <span className="text-2xl font-black text-emerald-600">{analytics ? analytics.successfulPayments || 0 : "..."}</span>
            </div>
            <span className="px-2.5 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">Razorpay</span>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-400 font-semibold uppercase block">Failed Payments</span>
              <span className="text-2xl font-black text-rose-600">{analytics ? analytics.failedPayments || 0 : "..."}</span>
            </div>
            <span className="px-2.5 py-1 bg-rose-100 text-rose-800 text-xs font-bold rounded-full">Errors</span>
          </div>
        </div>

        {/* Quick Management Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Link
            to="/admin/users"
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition group"
          >
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition">
              <FaUserShield />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Manage Platform Users</h3>
            <p className="text-gray-500 text-xs mt-1">View customer & vendor accounts, change roles, or delete users.</p>
          </Link>

          <Link
            to="/admin/services"
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition group"
          >
            <div className="w-12 h-12 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition">
              <FaListAlt />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Manage Service Listings</h3>
            <p className="text-gray-500 text-xs mt-1">Review all published vendor services across all categories.</p>
          </Link>

          <Link
            to="/admin/bookings"
            className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition group"
          >
            <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition">
              <FaBookmark />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Platform Bookings Audit</h3>
            <p className="text-gray-500 text-xs mt-1">Audit all platform booking transactions and statuses.</p>
          </Link>
        </div>
      </div>

      {/* Admin Vendor Document Inspection Modal */}
      {inspectModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setInspectModalOpen(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
            >
              <FaTimes className="text-lg" />
            </button>

            <h3 className="text-xl font-extrabold text-gray-900 mb-1 flex items-center gap-2">
              <FaShieldAlt className="text-amber-600" /> Admin Vendor Verification Review
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Review submitted credentials, business info, and uploaded documents before approving vendor.
            </p>

            {inspectLoading || !inspectVendor ? (
              <div className="py-12 text-center text-gray-400">Fetching vendor payload...</div>
            ) : (
              <div className="space-y-6">
                {/* Vendor Bio Header */}
                <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-100 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white font-black text-xl flex items-center justify-center overflow-hidden shrink-0 shadow-sm">
                    {inspectVendor.profileImage ? (
                      <img src={inspectVendor.profileImage} alt={inspectVendor.name} className="w-full h-full object-cover" />
                    ) : (
                      inspectVendor.name?.charAt(0) || "V"
                    )}
                  </div>
                  <div className="text-xs text-gray-700 min-w-0">
                    <h4 className="font-extrabold text-base text-gray-900 truncate">
                      {inspectVendor.businessName || inspectVendor.name}
                    </h4>
                    <p>Owner: <strong>{inspectVendor.name}</strong> • Phone: <strong>{inspectVendor.phone}</strong></p>
                    <p>Email: <strong>{inspectVendor.email}</strong> • Category: <strong>{inspectVendor.category || "General"}</strong></p>
                  </div>
                </div>

                {/* Verification Documents & Numbers Grid */}
                <div className="space-y-3">
                  <h5 className="font-bold text-gray-900 text-xs uppercase tracking-wider">Submitted Verification Documents</h5>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    {/* Aadhaar */}
                    <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900 flex items-center gap-1"><FaIdCard className="text-blue-500" /> Aadhaar Card</span>
                        <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">{inspectVendor.aadhaarStatus || "Pending"}</span>
                      </div>
                      <p className="text-gray-500">Number: <strong className="text-gray-800">{inspectVendor.aadhaarNumber || "Not Provided"}</strong></p>
                      {inspectVendor.aadhaarDoc ? (
                        <a
                          href={inspectVendor.aadhaarDoc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-pink-600 font-bold hover:underline"
                        >
                          <FaExternalLinkAlt /> Open Aadhaar File
                        </a>
                      ) : (
                        <span className="text-gray-400 italic block">No Aadhaar Document Uploaded</span>
                      )}
                    </div>

                    {/* PAN */}
                    <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900 flex items-center gap-1"><FaFilePdf className="text-purple-500" /> PAN Card</span>
                        <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">{inspectVendor.panStatus || "Pending"}</span>
                      </div>
                      <p className="text-gray-500">Number: <strong className="text-gray-800">{inspectVendor.panNumber || "Not Provided"}</strong></p>
                      {inspectVendor.panDoc ? (
                        <a
                          href={inspectVendor.panDoc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-pink-600 font-bold hover:underline"
                        >
                          <FaExternalLinkAlt /> Open PAN File
                        </a>
                      ) : (
                        <span className="text-gray-400 italic block">No PAN Document Uploaded</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Custom Rejection Reason Input */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Rejection Reason (If rejecting vendor)
                  </label>
                  <textarea
                    value={rejectionInput}
                    onChange={(e) => setRejectionInput(e.target.value)}
                    placeholder="Provide specific feedback on why vendor application is rejected..."
                    rows="2"
                    className="w-full p-3 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Admin Approval Actions */}
                <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-end gap-3">
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleVendorStatusUpdate(inspectVendor._id, "Rejected", rejectionInput)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-extrabold transition shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <FaTimesCircle /> Reject Vendor
                  </button>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleVendorStatusUpdate(inspectVendor._id, "Approved", "")}
                    className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold transition shadow-md shadow-emerald-200 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <FaCheckCircle /> Approve Vendor & Enable Login ✓
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default AdminDashboard;
