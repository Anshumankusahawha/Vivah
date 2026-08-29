import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import LocationSelector from "../../components/LocationSelector";
import { useVendorAuth } from "../../context/VendorAuthContext";
import { useToast } from "../../context/ToastContext";
import {
  FaStore,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaLock,
  FaArrowRight,
  FaBriefcase,
  FaCalendarAlt,
  FaUsers,
  FaTag,
} from "react-icons/fa";

const CATEGORY_OPTIONS = [
  "Banquet Hall",
  "Catering",
  "Photography",
  "Flower & Decor",
  "DJ & Sound",
  "Tent & Setup",
  "Decoration",
  "Makeup & Hair",
  "Bridal Wear",
  "Mehendi Artist",
  "Wedding Planner",
  "Other Services",
];

const VendorAuth = () => {
  const [activeTab, setActiveTab] = useState("login"); // 'login' or 'register'
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { loginVendor } = useVendorAuth();
  const { showToast } = useToast();

  // Form States
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    ownerName: "",
    businessName: "",
    email: "",
    phone: "",
    whatsappNumber: "",
    category: "Decoration",
    experienceYears: "",
    establishmentYear: "",
    employeeCount: "1-5",
    businessDescription: "",
    stateName: "",
    districtName: "",
    tehsilName: "",
    cityName: "",
    pincode: "",
    address: "",
    password: "",
  });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLocationChange = (loc) => {
    setRegisterData((prev) => ({ ...prev, ...loc }));
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      showToast("Please fill in email and password", "error");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/auth/login-vendor", loginData);

      if (res.data.success) {
        showToast("Vendor Login Successful! Welcome back.", "success");
        loginVendor(res.data.vendor, res.data.token);
        navigate("/vendor/dashboard");
      }
    } catch (error) {
      console.error(error);
      showToast(error.response?.data?.message || "Vendor login failed", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    const { ownerName, businessName, email, phone, password, stateName, districtName, tehsilName, cityName } = registerData;

    if (!ownerName || !businessName || !email || !phone || !password) {
      showToast("Please fill in all required personal and business fields", "error");
      return;
    }

    if (!stateName || !districtName || !tehsilName || !cityName) {
      showToast("Please select your state, district, tehsil, and city/village location", "warning");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        name: ownerName,
        ownerName,
        businessName,
        email,
        phone,
        whatsappNumber: registerData.whatsappNumber || phone,
        category: registerData.category,
        experienceYears: registerData.experienceYears,
        establishmentYear: registerData.establishmentYear,
        employeeCount: registerData.employeeCount,
        businessDescription: registerData.businessDescription,
        stateName: registerData.stateName,
        districtName: registerData.districtName,
        tehsilName: registerData.tehsilName,
        cityName: registerData.cityName,
        city: registerData.cityName,
        pincode: registerData.pincode,
        address: registerData.address,
        password,
      };

      const res = await axios.post("http://localhost:5000/api/auth/register-vendor", payload);

      if (res.data.success) {
        showToast("Vendor Registration Successful! Please login to complete your vendor profile.", "success");
        setActiveTab("login");
        setLoginData({ email: registerData.email, password: "" });
      }
    } catch (error) {
      console.error(error);
      showToast(error.response?.data?.message || "Vendor registration failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <Navbar />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 w-full flex-grow flex items-center justify-center">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden w-full grid grid-cols-1 md:grid-cols-12">
          {/* Left Decorative Banner */}
          <div className="md:col-span-4 bg-gradient-to-br from-pink-600 via-rose-600 to-purple-700 text-white p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                Partner With Vivah
              </span>
              <h2 className="text-2xl font-extrabold tracking-tight mt-4 leading-tight">
                Grow Your Wedding Business
              </h2>
              <p className="text-pink-100 text-xs mt-3 leading-relaxed">
                Connect with thousands of couples planning their special day. Build customer trust with verified credentials and explicit location coverage.
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/20 text-xs text-pink-100 space-y-2">
              <p className="flex items-center gap-1.5 font-bold">✓ Verified Partner Portal</p>
              <p className="flex items-center gap-1.5 font-bold">✓ Hierarchical Location Search</p>
              <p className="flex items-center gap-1.5 font-bold">✓ Zero Setup Fee</p>
            </div>
          </div>

          {/* Right Authentication Form */}
          <div className="md:col-span-8 p-6 sm:p-10 flex flex-col justify-center">
            {/* Tab Selector Buttons */}
            <div className="flex items-center bg-gray-100 p-1.5 rounded-2xl mb-8">
              <button
                type="button"
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition ${
                  activeTab === "login"
                    ? "bg-white text-pink-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Vendor Login
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("register")}
                className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition ${
                  activeTab === "register"
                    ? "bg-white text-pink-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                Register New Vendor
              </button>
            </div>

            {/* Form 1: Vendor Login */}
            {activeTab === "login" && (
              <form onSubmit={handleLoginSubmit} className="space-y-4 max-w-md mx-auto w-full">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                    Vendor Email
                  </label>
                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      placeholder="vendor@example.com"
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
                      value={loginData.password}
                      onChange={handleLoginChange}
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
                  {loading ? "Logging in..." : "Login to Vendor Dashboard"} <FaArrowRight />
                </button>

                <p className="text-center text-xs text-gray-500 mt-6">
                  Don't have a vendor account?{" "}
                  <button
                    type="button"
                    onClick={() => setActiveTab("register")}
                    className="text-pink-600 font-bold hover:underline"
                  >
                    Register Here
                  </button>
                </p>
              </form>
            )}

            {/* Form 2: Detailed Vendor Registration */}
            {activeTab === "register" && (
              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                {/* Section 1: Personal Information */}
                <div>
                  <h3 className="text-sm font-black text-gray-900 border-b border-gray-100 pb-2 mb-3 flex items-center gap-2">
                    <FaUser className="text-pink-600" /> Personal Information
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        Owner Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="ownerName"
                        value={registerData.ownerName}
                        onChange={handleRegisterChange}
                        placeholder="Full name of owner"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        Business Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        value={registerData.businessName}
                        onChange={handleRegisterChange}
                        placeholder="e.g. Royal Wedding Decorators"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={registerData.email}
                        onChange={handleRegisterChange}
                        placeholder="vendor@email.com"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={registerData.phone}
                        onChange={handleRegisterChange}
                        placeholder="+91 9876543210"
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        name="whatsappNumber"
                        value={registerData.whatsappNumber}
                        onChange={handleRegisterChange}
                        placeholder="+91 9876543210"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2: Business Details */}
                <div>
                  <h3 className="text-sm font-black text-gray-900 border-b border-gray-100 pb-2 mb-3 flex items-center gap-2">
                    <FaStore className="text-pink-600" /> Business Information
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        Primary Category
                      </label>
                      <select
                        name="category"
                        value={registerData.category}
                        onChange={handleRegisterChange}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-pink-500"
                      >
                        {CATEGORY_OPTIONS.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        Years of Experience
                      </label>
                      <input
                        type="number"
                        name="experienceYears"
                        value={registerData.experienceYears}
                        onChange={handleRegisterChange}
                        placeholder="e.g. 5"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                        Establishment Year
                      </label>
                      <input
                        type="number"
                        name="establishmentYear"
                        value={registerData.establishmentYear}
                        onChange={handleRegisterChange}
                        placeholder="e.g. 2018"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                      Business Description
                    </label>
                    <textarea
                      name="businessDescription"
                      value={registerData.businessDescription}
                      onChange={handleRegisterChange}
                      rows="2"
                      placeholder="Briefly describe your wedding services and specialty..."
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                    />
                  </div>
                </div>

                {/* Section 3: Hierarchical Location */}
                <div>
                  <h3 className="text-sm font-black text-gray-900 border-b border-gray-100 pb-2 mb-3 flex items-center gap-2">
                    <FaMapMarkerAlt className="text-pink-600" /> Business Location (Hierarchical)
                  </h3>

                  <LocationSelector
                    selectedState={registerData.stateName}
                    selectedDistrict={registerData.districtName}
                    selectedTehsil={registerData.tehsilName}
                    selectedCity={registerData.cityName}
                    pincode={registerData.pincode}
                    address={registerData.address}
                    onChange={handleLocationChange}
                    layout="grid"
                    theme="pink"
                  />
                </div>

                {/* Password & Submit */}
                <div className="pt-2 border-t border-gray-100">
                  <div className="mb-4">
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                      Create Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="password"
                        name="password"
                        value={registerData.password}
                        onChange={handleRegisterChange}
                        placeholder="••••••••"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-pink-600 to-rose-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-pink-200 hover:from-pink-700 hover:to-rose-600 transition text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? "Registering..." : "Submit Vendor Registration"} <FaArrowRight />
                  </button>

                  <p className="text-center text-xs text-gray-500 mt-4">
                    Already registered?{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("login")}
                      className="text-pink-600 font-bold hover:underline"
                    >
                      Login Here
                    </button>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VendorAuth;

