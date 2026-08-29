import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { FaEnvelope, FaLock, FaStore, FaArrowRight } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      showToast("Please fill in both email and password", "error");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);

      if (res.data.success) {
        showToast("Customer Login Successful! Redirecting to Dashboard...", "success");
        login(res.data.user, res.data.token);
        navigate("/dashboard");
      }
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || "Customer login failed";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="max-w-md mx-auto px-6 py-12 w-full flex-grow flex items-center justify-center">
        <div className="bg-white w-full rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              Customer Login
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Sign in to manage your wedding bookings and saved services.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-600 to-rose-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-pink-200 hover:from-pink-700 hover:to-rose-600 transition text-sm flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login to Customer Account"} <FaArrowRight />
            </button>
          </form>

          {/* Quick Divider */}
          <div className="my-6 flex items-center">
            <hr className="flex-1 border-gray-200" />
            <span className="mx-3 text-xs font-bold text-gray-400 uppercase">OR</span>
            <hr className="flex-1 border-gray-200" />
          </div>

          {/* Action Links */}
          <div className="space-y-3">
            <Link to="/register" className="block">
              <button className="w-full border border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition text-sm">
                Create New Customer Account
              </button>
            </Link>

            <Link to="/vendor/auth" className="block text-center">
              <button className="w-full border-2 border-pink-600 text-pink-600 font-semibold py-3 rounded-xl hover:bg-pink-50 transition text-sm flex items-center justify-center gap-2">
                <FaStore /> Vendor Portal Login
              </button>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Login;