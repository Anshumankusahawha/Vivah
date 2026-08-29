import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import { FaShieldAlt, FaLock, FaEnvelope, FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !password) {
      setErrorMessage("Please enter both email address and admin password.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        email: email.trim().toLowerCase(),
        password,
      });

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("adminToken", res.data.token);
        localStorage.setItem("role", "admin");
        localStorage.setItem("user", JSON.stringify(res.data.user));

        showToast("Welcome Back, System Admin! 👋", "success");
        navigate("/admin/dashboard");
      }
    } catch (error) {
      console.error("Admin Login Error:", error);
      const msg = error.response?.data?.message || "Invalid Admin Credentials";
      setErrorMessage(msg);
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col justify-between selection:bg-amber-500 selection:text-white">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6 my-8">
        <div className="w-full max-w-md bg-gray-800/90 border border-gray-700/80 rounded-3xl p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          {/* Subtle Top Glow Accent */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />

          {/* Header Icon & Title */}
          <div className="text-center mb-8 relative z-10">
            <div className="w-16 h-16 bg-gradient-to-tr from-amber-500 to-rose-600 rounded-2xl mx-auto flex items-center justify-center text-white text-3xl shadow-lg shadow-amber-500/30 mb-4">
              <FaShieldAlt />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">Vivah Admin Authentication</h1>
            <p className="text-xs text-gray-400 mt-1">
              Restricted portal. System Administrator credentials required.
            </p>
          </div>

          {/* Error Callout */}
          {errorMessage && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-semibold text-center leading-relaxed">
              {errorMessage}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleAdminLogin} className="space-y-5 relative z-10">
            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FaEnvelope className="text-amber-400" /> Admin Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@vivah.com"
                  className="w-full bg-gray-900/80 border border-gray-700 rounded-xl py-3 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition shadow-inner"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <FaLock className="text-amber-400" /> Security Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-gray-900/80 border border-gray-700 rounded-xl py-3 px-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition shadow-inner"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200 transition cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 text-white font-extrabold py-3.5 px-6 rounded-xl text-sm transition shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Authorize Admin Access →"}
            </button>
          </form>

          {/* Footer Back Navigation */}
          <div className="mt-8 pt-6 border-t border-gray-700/50 text-center relative z-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-amber-400 transition"
            >
              <FaArrowLeft /> Return to Main Platform
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminLogin;
