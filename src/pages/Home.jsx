import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../components/navbar";
import HeroSlider from "../components/HeroSlider";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaLayerGroup,
  FaCheckCircle,
  FaStar,
  FaArrowRight,
  FaShieldAlt,
  FaStore,
  FaUserCheck,
  FaRegHandshake,
  FaCalendarCheck,
  FaQuoteLeft,
  FaWhatsapp,
} from "react-icons/fa";

const Home = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search Bar State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchCity, setSearchCity] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);

      // Fetch Services
      const servicesRes = await axios.get("http://localhost:5000/api/services");
      if (servicesRes.data.success) {
        setServices(servicesRes.data.services || []);
      }

      // Fetch Categories
      const categoriesRes = await axios.get("http://localhost:5000/api/categories");
      if (categoriesRes.data.success) {
        setCategories(categoriesRes.data.categories || []);
      }
    } catch (error) {
      console.error("Home data error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.append("search", searchQuery);
    if (selectedCategory) params.append("category", selectedCategory);
    if (searchCity) params.append("city", searchCity);

    navigate(`/services?${params.toString()}`);
  };

  // Filter verified vendors from services
  const verifiedVendorsList = services
    .map((s) => s.vendor)
    .filter((v) => v && (v.isVerified || v.verificationStatus === "Verified"))
    .reduce((acc, current) => {
      const x = acc.find((item) => item._id === current._id);
      if (!x) return acc.concat([current]);
      return acc;
    }, [])
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* 1. HERO SECTION WITH SEARCH BAR */}
      <div className="relative bg-gradient-to-r from-pink-700 via-rose-600 to-purple-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-pink-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 border border-white/20">
            <FaShieldAlt /> India's #1 Wedding Service Marketplace
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            Book Top Wedding Vendors & Services for Your Big Day
          </h1>

          <p className="text-pink-100 text-base sm:text-lg max-w-2xl mx-auto mt-4 font-normal">
            Compare verified photographers, caterers, banquet halls, DJs & decorators in your city with guaranteed transparency.
          </p>

          {/* Integrated Multi-Field Search Form */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-10 max-w-4xl mx-auto bg-white p-3 md:p-4 rounded-3xl shadow-2xl text-gray-800 border border-white/30 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
          >
            {/* Keyword Input */}
            <div className="md:col-span-4 flex items-center px-3 border-b md:border-b-0 md:border-r border-gray-100 py-2">
              <FaSearch className="text-pink-600 text-lg mr-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What service do you need?"
                className="w-full text-sm font-medium focus:outline-none bg-transparent"
              />
            </div>

            {/* Category Selector */}
            <div className="md:col-span-3 flex items-center px-3 border-b md:border-b-0 md:border-r border-gray-100 py-2">
              <FaLayerGroup className="text-pink-600 text-lg mr-3 shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full text-sm font-medium focus:outline-none bg-transparent text-gray-700"
              >
                <option value="">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* City Input */}
            <div className="md:col-span-3 flex items-center px-3 py-2">
              <FaMapMarkerAlt className="text-pink-600 text-lg mr-3 shrink-0" />
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="City (e.g. Mumbai)"
                className="w-full text-sm font-medium focus:outline-none bg-transparent"
              />
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-700 hover:to-rose-600 text-white font-bold py-3 px-4 rounded-2xl transition duration-300 shadow-md text-sm flex items-center justify-center gap-1.5"
              >
                Search <FaArrowRight />
              </button>
            </div>
          </form>

          {/* Quick Stats Badges */}
          <div className="mt-10 flex items-center justify-center gap-8 flex-wrap text-xs text-pink-100 font-semibold">
            <span className="flex items-center gap-1.5">
              <FaCheckCircle className="text-emerald-400" /> 100% Verified Vendors
            </span>
            <span className="flex items-center gap-1.5">
              <FaCheckCircle className="text-emerald-400" /> Transparent Pricing
            </span>
            <span className="flex items-center gap-1.5">
              <FaCheckCircle className="text-emerald-400" /> Instant Inquiry & Booking
            </span>
          </div>
        </div>
      </div>

      {/* 2. DYNAMIC CATEGORIES SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Explore Wedding Categories
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Browse top categories to find specialized wedding professionals.
            </p>
          </div>

          <Link
            to="/services"
            className="text-pink-600 font-bold text-sm hover:underline flex items-center gap-1.5 shrink-0"
          >
            View All Services <FaArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.slice(0, 8).map((cat) => (
            <Link
              key={cat._id}
              to={`/services?category=${encodeURIComponent(cat.name)}`}
              className="bg-white rounded-2xl p-4 text-center border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 group"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl overflow-hidden mb-3 bg-pink-50 flex items-center justify-center text-pink-600 font-bold text-xl group-hover:scale-110 transition">
                {cat.image ? (
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                ) : (
                  <FaLayerGroup />
                )}
              </div>
              <h3 className="font-bold text-gray-900 text-xs group-hover:text-pink-600 transition truncate">
                {cat.name}
              </h3>
              <span className="text-[10px] text-gray-400 font-medium block mt-0.5">
                {cat.serviceCount || 0} listings
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* 3. VERIFIED VENDORS SHOWCASE */}
      {verifiedVendorsList.length > 0 && (
        <div className="bg-gradient-to-b from-white to-pink-50/50 py-16 px-6 border-y border-gray-100">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="bg-blue-100 text-blue-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Trusted Partners
              </span>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-3">
                Featured Verified Vendors ✓
              </h2>
              <p className="text-gray-500 text-sm mt-2">
                Handpicked wedding service providers with verified credentials and top ratings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {verifiedVendorsList.map((vendor) => (
                <div
                  key={vendor._id}
                  className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-pink-100 border-2 border-white shadow-md overflow-hidden flex items-center justify-center font-bold text-pink-600 text-xl shrink-0">
                        {vendor.profileImage ? (
                          <img src={vendor.profileImage} alt={vendor.name} className="w-full h-full object-cover" />
                        ) : (
                          vendor.name?.charAt(0) || "V"
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 text-base line-clamp-1">{vendor.businessName || vendor.name}</h3>
                        <span className="text-blue-600 text-xs font-bold flex items-center gap-1">
                          <FaCheckCircle /> Verified Vendor ✓
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-500 text-xs line-clamp-2 mb-4">
                      {vendor.businessDescription || `Premier wedding professional based in ${vendor.city || "India"}.`}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
                    {vendor.phone && (
                      <a
                        href={`https://wa.me/${(vendor.whatsappNumber || vendor.phone).replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 text-white p-2.5 rounded-xl hover:bg-emerald-700 transition"
                        title="WhatsApp Vendor"
                      >
                        <FaWhatsapp className="text-base" />
                      </a>
                    )}
                    <Link
                      to={`/vendor-profile/${vendor._id}`}
                      className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-xl text-xs text-center transition"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. POPULAR SERVICES GRID */}
      <div className="max-w-7xl mx-auto px-6 py-16 w-full">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Popular Wedding Services
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Handcrafted packages & listings tailored for your wedding celebration.
            </p>
          </div>

          <Link
            to="/services"
            className="text-pink-600 font-bold text-sm hover:underline flex items-center gap-1.5 shrink-0"
          >
            Browse All <FaArrowRight />
          </Link>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-3xl h-80 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-12 text-gray-400 bg-white rounded-3xl border border-gray-100">
            No services listed yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </div>

      {/* 5. HOW IT WORKS SECTION */}
      <div className="bg-white py-16 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="bg-pink-100 text-pink-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Simple Process
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-3">
              How Vivah Marketplace Works
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Book your wedding service in 3 easy steps with zero hassle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <div className="w-16 h-16 bg-pink-600 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-6 shadow-lg shadow-pink-200">
                <FaSearch />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">1. Discover Services</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Filter by category, city, budget, and reviews to find perfect wedding professionals.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-6 shadow-lg shadow-purple-200">
                <FaRegHandshake />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">2. Connect & Compare</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Contact vendors via WhatsApp or phone, request quotes, and discuss your event vision.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-6 shadow-lg shadow-emerald-200">
                <FaCalendarCheck />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">3. Book & Pay Securely</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Submit booking requests, pay advance amounts online, and receive official receipts.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 6. CALL-TO-ACTION FOR VENDORS */}
      <div className="bg-gradient-to-r from-gray-900 via-purple-950 to-gray-900 text-white py-16 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="w-16 h-16 bg-pink-600 text-white rounded-2xl flex items-center justify-center text-2xl mx-auto mb-6 shadow-xl">
            <FaStore />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Are You a Wedding Service Provider?
          </h2>
          <p className="text-gray-300 text-base max-w-xl mx-auto mt-3">
            Join India's premier wedding marketplace. Showcase your services, receive verified leads, get verified badges, and grow your wedding business.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/vendor/auth"
              className="bg-pink-600 hover:bg-pink-700 text-white font-bold px-8 py-3.5 rounded-2xl transition duration-300 shadow-xl shadow-pink-600/30 text-sm"
            >
              Register as Vendor Today
            </Link>
            <Link
              to="/login"
              className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3.5 rounded-2xl transition duration-300 border border-white/20 text-sm"
            >
              Customer Login
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home;