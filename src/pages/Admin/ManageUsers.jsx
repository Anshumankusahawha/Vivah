import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import {
  FaTrash,
  FaUsers,
  FaArrowLeft,
  FaCheckCircle,
  FaTimesCircle,
  FaShieldAlt,
  FaStar,
  FaStore,
  FaFileAlt,
  FaTimes,
  FaExternalLinkAlt,
  FaExclamationTriangle,
  FaIdCard,
  FaFilePdf,
} from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("all"); // "all", "vendors", "pending-verification"

  // Admin Document Inspection Modal State
  const [inspectModalOpen, setInspectModalOpen] = useState(false);
  const [inspectVendor, setInspectVendor] = useState(null);
  const [inspectLoading, setInspectLoading] = useState(false);
  const [rejectionInput, setRejectionInput] = useState("");
  const [actionLoading, setActionLoading] = useState(false);

  const { showToast } = useToast();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchUsers();
  }, [token]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setUsers(res.data.users || []);
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to fetch users", "error");
    } finally {
      setLoading(false);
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

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/admin/users/${userId}/role`,
        { role: newRole },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        showToast(res.data.message, "success");
        setUsers(users.map((u) => (u._id === userId ? { ...u, role: newRole } : u)));
      }
    } catch (error) {
      showToast("Role update failed", "error");
    }
  };

  const handleVerificationChange = async (vendorId, status, customReason = "") => {
    try {
      setActionLoading(true);
      const res = await axios.put(
        `http://localhost:5000/api/admin/vendors/${vendorId}/verify`,
        { status, rejectionReason: customReason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        showToast(`Vendor status updated to ${status}`, "success");
        setUsers(
          users.map((u) =>
            u._id === vendorId
              ? {
                  ...u,
                  verificationStatus: status,
                  isVerified: status === "Verified",
                  rejectionReason: customReason,
                }
              : u
          )
        );
        if (inspectVendor && inspectVendor._id === vendorId) {
          setInspectVendor(res.data.vendor);
        }
        setInspectModalOpen(false);
      }
    } catch (error) {
      showToast("Verification status update failed", "error");
    } finally {
      setActionLoading(false);
    }
  };

  const handleToggleFeatured = async (vendorId) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/admin/vendors/${vendorId}/featured`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        showToast(res.data.message, "success");
        setUsers(
          users.map((u) =>
            u._id === vendorId ? { ...u, isFeatured: res.data.isFeatured } : u
          )
        );
      }
    } catch (error) {
      showToast("Toggle featured failed", "error");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (
      !window.confirm(
        "Are you sure you want to delete this account? All associated listings and bookings will be removed."
      )
    ) {
      return;
    }

    try {
      const res = await axios.delete(`http://localhost:5000/api/admin/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        showToast("User deleted successfully", "success");
        setUsers(users.filter((u) => u._id !== userId));
      }
    } catch (error) {
      showToast("Failed to delete user", "error");
    }
  };

  const filteredUsers = users.filter((u) => {
    if (activeTab === "vendors") return u.role === "vendor";
    if (activeTab === "pending-verification")
      return u.role === "vendor" && u.verificationStatus !== "Verified";
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-4 border-b border-gray-200 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <FaShieldAlt className="text-amber-600" /> Vendor Verification & User Control
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Inspect uploaded verification documents, approve vendor badges, and manage platform permissions.
            </p>
          </div>

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 text-amber-600 font-semibold text-sm hover:underline shrink-0"
          >
            <FaArrowLeft /> Back to Admin Dashboard
          </Link>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-3 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === "all"
                ? "bg-amber-600 text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-amber-50"
            }`}
          >
            All Accounts ({users.length})
          </button>
          <button
            onClick={() => setActiveTab("vendors")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === "vendors"
                ? "bg-amber-600 text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-amber-50"
            }`}
          >
            Vendors Only ({users.filter((u) => u.role === "vendor").length})
          </button>
          <button
            onClick={() => setActiveTab("pending-verification")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
              activeTab === "pending-verification"
                ? "bg-amber-600 text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-amber-50"
            }`}
          >
            Pending Verification ({users.filter((u) => u.role === "vendor" && u.verificationStatus !== "Verified").length})
          </button>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-gray-400">Loading user records...</div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-12 text-center text-gray-400">No accounts match this filter.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    <th className="py-4 px-6">User / Vendor</th>
                    <th className="py-4 px-6">Contact Info</th>
                    <th className="py-4 px-6">Verification Badge</th>
                    <th className="py-4 px-6">Featured</th>
                    <th className="py-4 px-6">Role</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {filteredUsers.map((user) => (
                    <tr key={user._id} className="hover:bg-gray-50/50 transition">
                      <td className="py-4 px-6">
                        <div className="font-bold text-gray-900 flex items-center gap-1.5">
                          {user.name}
                          {user.isVerified && (
                            <span className="text-emerald-700 text-xs font-bold flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200" title="Verified Vendor ✓">
                              <FaCheckCircle className="text-emerald-600" /> Verified ✓
                            </span>
                          )}
                        </div>
                        {user.businessName && (
                          <div className="text-xs text-amber-700 font-semibold mt-0.5 flex items-center gap-1">
                            <FaStore className="text-xs" /> {user.businessName}
                          </div>
                        )}
                      </td>

                      <td className="py-4 px-6 text-gray-600">
                        <div>{user.email}</div>
                        <div className="text-xs text-gray-400">{user.phone || "No phone"}</div>
                        <div className="text-xs text-gray-400">{user.city ? `📍 ${user.city}` : ""}</div>
                      </td>

                      <td className="py-4 px-6">
                        {user.role === "vendor" ? (
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                                user.verificationStatus === "Verified"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : user.verificationStatus === "Rejected"
                                  ? "bg-rose-100 text-rose-800"
                                  : user.verificationStatus === "Under Review"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {user.verificationStatus || "Pending"}
                            </span>

                            <button
                              onClick={() => handleOpenInspectModal(user._id)}
                              className="bg-amber-50 hover:bg-amber-100 text-amber-800 px-2.5 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 border border-amber-200 cursor-pointer"
                              title="Review Uploaded Verification Documents"
                            >
                              <FaFileAlt /> Review Docs
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">N/A (Customer)</span>
                        )}
                      </td>

                      <td className="py-4 px-6">
                        {user.role === "vendor" ? (
                          <button
                            onClick={() => handleToggleFeatured(user._id)}
                            className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center gap-1 transition cursor-pointer ${
                              user.isFeatured
                                ? "bg-amber-500 text-white shadow-sm"
                                : "bg-gray-100 text-gray-500 hover:bg-amber-50 hover:text-amber-600"
                            }`}
                          >
                            <FaStar className={user.isFeatured ? "text-white" : "text-gray-400"} />
                            {user.isFeatured ? "Featured" : "Standard"}
                          </button>
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </td>

                      <td className="py-4 px-6">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user._id, e.target.value)}
                          className="px-3 py-1.5 border border-gray-200 rounded-xl text-xs font-bold bg-white focus:outline-none focus:border-amber-500 cursor-pointer"
                        >
                          <option value="user">User</option>
                          <option value="vendor">Vendor</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>

                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDeleteUser(user._id)}
                          className="p-2.5 text-rose-600 hover:bg-rose-50 rounded-xl transition cursor-pointer"
                          title="Delete Account"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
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
              <FaShieldAlt className="text-amber-600" /> Admin Vendor Document Review
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Review submitted credentials, business info, and uploaded documents before approving verification.
            </p>

            {inspectLoading || !inspectVendor ? (
              <div className="py-12 text-center text-gray-400">Fetching vendor verification payload...</div>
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
                    <p>Email: <strong>{inspectVendor.email}</strong> • WhatsApp: <strong>{inspectVendor.whatsappNumber || inspectVendor.phone}</strong></p>
                  </div>
                </div>

                {/* Location Hierarchy */}
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs space-y-1 text-gray-700">
                  <h5 className="font-bold text-gray-900 uppercase tracking-wider mb-2">Location Hierarchy</h5>
                  <p>State: <strong>{inspectVendor.location?.state?.name || "Not Specified"}</strong></p>
                  <p>District: <strong>{inspectVendor.location?.district?.name || "Not Specified"}</strong></p>
                  <p>Tehsil / Block: <strong>{inspectVendor.location?.tehsil?.name || "Not Specified"}</strong></p>
                  <p>City / Village: <strong>{inspectVendor.location?.city?.name || inspectVendor.city || "Not Specified"}</strong></p>
                  <p>Pincode: <strong>{inspectVendor.location?.pincode || "Not Specified"}</strong></p>
                  <p>Address: <strong>{inspectVendor.location?.address || inspectVendor.address || "Not Specified"}</strong></p>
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

                    {/* GST */}
                    <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">GST Registration</span>
                        <span className="text-[10px] text-gray-400 font-semibold">Optional</span>
                      </div>
                      <p className="text-gray-500">GSTIN: <strong className="text-gray-800">{inspectVendor.gstNumber || "Not Provided"}</strong></p>
                      {inspectVendor.gstDoc ? (
                        <a
                          href={inspectVendor.gstDoc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-pink-600 font-bold hover:underline"
                        >
                          <FaExternalLinkAlt /> Open GST Certificate
                        </a>
                      ) : (
                        <span className="text-gray-400 italic block">No GST Certificate</span>
                      )}
                    </div>

                    {/* Business Proof */}
                    <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-gray-900">Business Proof / License</span>
                        <span className="text-[10px] text-gray-400 font-semibold">Optional</span>
                      </div>
                      <p className="text-gray-500">Reg No.: <strong className="text-gray-800">{inspectVendor.businessRegistrationNumber || "Not Provided"}</strong></p>
                      {inspectVendor.businessProofDoc || inspectVendor.verificationDocument ? (
                        <a
                          href={inspectVendor.businessProofDoc || inspectVendor.verificationDocument}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1 text-pink-600 font-bold hover:underline"
                        >
                          <FaExternalLinkAlt /> Open Proof File
                        </a>
                      ) : (
                        <span className="text-gray-400 italic block">No Business Proof File</span>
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
                    placeholder="Provide specific feedback on why verification is rejected (e.g. Blurry Aadhaar copy, mismatched business name)..."
                    rows="2"
                    className="w-full p-3 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Admin Approval Actions */}
                <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-end gap-3">
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleVerificationChange(inspectVendor._id, "Rejected", rejectionInput)}
                    className="w-full sm:w-auto px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-extrabold transition shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <FaTimesCircle /> Reject Vendor
                  </button>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleVerificationChange(inspectVendor._id, "Under Review", "")}
                    className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-extrabold transition shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    Mark Under Review
                  </button>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleVerificationChange(inspectVendor._id, "Verified", "")}
                    className="w-full sm:w-auto px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-extrabold transition shadow-md shadow-emerald-200 flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <FaCheckCircle /> Approve & Mark Verified ✓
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

export default ManageUsers;

