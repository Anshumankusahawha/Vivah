import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import {
  FaCheckCircle,
  FaPhoneAlt,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaEnvelope,
  FaStore,
  FaBriefcase,
  FaStar,
  FaCalendarCheck,
  FaClock,
  FaCommentAlt,
  FaExternalLinkAlt,
  FaShieldAlt,
  FaUserCheck,
} from "react-icons/fa";

const VendorProfile = () => {
  const { id } = useParams();
  const [vendor, setVendor] = useState(null);
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [trustMetrics, setTrustMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchVendorProfile();
  }, [id]);

  const fetchVendorProfile = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/auth/vendor-profile/${id}`);
      if (res.data.success) {
        setVendor(res.data.vendor);
        setServices(res.data.services || []);
        setReviews(res.data.reviews || []);
        setTrustMetrics(res.data.trustMetrics || null);
      }
    } catch (error) {
      console.error("Fetch Vendor Profile Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center text-gray-400">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-pink-600 mr-3"></div>
          Loading vendor profile & verified credentials...
        </div>
        <Footer />
      </div>
    );
  }

  if (!vendor) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-grow flex flex-col items-center justify-center p-6">
          <h2 className="text-2xl font-bold text-gray-800">Vendor Profile Not Found</h2>
          <p className="text-gray-500 mt-2 mb-4">The vendor profile you are looking for does not exist.</p>
          <Link to="/services" className="bg-pink-600 text-white px-6 py-2.5 rounded-xl font-semibold">
            Browse All Services
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const isVerified = vendor.isVerified || vendor.verificationStatus === "Verified";
  const whatsappNum = vendor.whatsappNumber || vendor.phone;
  const whatsappUrl = whatsappNum
    ? `https://wa.me/${whatsappNum.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
        `Hi ${vendor.name}, I am interested in booking your wedding services listed on Vivah.`
      )}`
    : null;

  // Format Location String
  const locState = vendor.location?.state?.name || "";
  const locDistrict = vendor.location?.district?.name || "";
  const locTehsil = vendor.location?.tehsil?.name || "";
  const locCity = vendor.location?.city?.name || vendor.city || "";
  const locPincode = vendor.location?.pincode || "";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Cover Banner */}
      <div className="relative h-64 md:h-80 w-full bg-gradient-to-r from-pink-600 via-rose-600 to-purple-800 overflow-hidden">
        {vendor.coverImage && (
          <img
            src={vendor.coverImage}
            alt={vendor.businessName || vendor.name}
            className="w-full h-full object-cover opacity-60"
          />
        )}
      </div>

      {/* Profile Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full -mt-24 relative z-10 mb-8">
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Vendor Avatar */}
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl bg-pink-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center text-pink-600 font-extrabold text-3xl shrink-0">
              {vendor.profileImage ? (
                <img src={vendor.profileImage} alt={vendor.name} className="w-full h-full object-cover" />
              ) : (
                vendor.name?.charAt(0) || "V"
              )}
            </div>

            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl md:text-3xl font-black text-gray-900">
                  {vendor.businessName || vendor.name}
                </h1>
                {isVerified && (
                  <span className="bg-emerald-50 text-emerald-800 text-xs font-black px-3.5 py-1.5 rounded-full border border-emerald-200 flex items-center gap-1.5 shadow-sm">
                    <FaCheckCircle className="text-emerald-600 text-sm" /> Verified Vendor ✓
                  </span>
                )}
              </div>

              <p className="text-gray-500 text-sm mt-1.5 flex items-center gap-3 flex-wrap">
                <span>By <strong>{vendor.name}</strong></span>
                {locCity && (
                  <span className="flex items-center gap-1 text-pink-600 font-bold">
                    <FaMapMarkerAlt /> {locCity}{locState ? `, ${locState}` : ""}
                  </span>
                )}
                {vendor.experienceYears > 0 && (
                  <span className="flex items-center gap-1 text-amber-600 font-bold">
                    <FaBriefcase /> {vendor.experienceYears} Years Experience
                  </span>
                )}
              </p>

              {vendor.businessDescription && (
                <p className="text-gray-600 text-sm mt-3 max-w-2xl leading-relaxed">
                  {vendor.businessDescription}
                </p>
              )}
            </div>
          </div>

          {/* Direct Contact Action Buttons */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-2xl transition duration-300 shadow-md shadow-emerald-200 flex items-center justify-center gap-2 text-sm"
              >
                <FaWhatsapp className="text-xl" /> WhatsApp Vendor
              </a>
            )}

            {vendor.phone && (
              <a
                href={`tel:${vendor.phone}`}
                className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-2xl transition duration-300 shadow-md flex items-center justify-center gap-2 text-sm"
              >
                <FaPhoneAlt /> Call {vendor.phone}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Grid: Left Trust Stats & Location, Right Services & Reviews */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex-grow mb-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Trust Information Card & Detailed Location */}
        <div className="lg:col-span-4 space-y-6">
          {/* Trust Indicators Card */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
            <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-3">
              <FaShieldAlt className="text-pink-600" /> Vendor Trust Indicators
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-pink-50/50 rounded-2xl border border-pink-100 text-center">
                <span className="text-2xl font-black text-pink-600 block">
                  ⭐ {trustMetrics?.averageRating ? trustMetrics.averageRating.toFixed(1) : "New"}
                </span>
                <span className="text-gray-500 font-semibold block mt-0.5">
                  {trustMetrics?.totalReviews || 0} Reviews
                </span>
              </div>

              <div className="p-3.5 bg-purple-50/50 rounded-2xl border border-purple-100 text-center">
                <span className="text-2xl font-black text-purple-600 block">
                  {trustMetrics?.experienceYears || 0} Yrs
                </span>
                <span className="text-gray-500 font-semibold block mt-0.5">Experience</span>
              </div>

              <div className="p-3.5 bg-blue-50/50 rounded-2xl border border-blue-100 text-center">
                <span className="text-2xl font-black text-blue-600 block">
                  {trustMetrics?.completedBookings || 0}
                </span>
                <span className="text-gray-500 font-semibold block mt-0.5">Completed Bookings</span>
              </div>

              <div className="p-3.5 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-center">
                <span className="text-2xl font-black text-emerald-600 block">
                  {trustMetrics?.totalServices || services.length}
                </span>
                <span className="text-gray-500 font-semibold block mt-0.5">Active Services</span>
              </div>
            </div>

            <div className="space-y-2 text-xs pt-2 border-t border-gray-100 text-gray-600">
              <p className="flex items-center justify-between">
                <span className="text-gray-400">Response Rate:</span>
                <strong className="text-emerald-600 font-bold">{trustMetrics?.responseRate || "98%"}</strong>
              </p>
              <p className="flex items-center justify-between">
                <span className="text-gray-400">Response Time:</span>
                <strong className="text-gray-800 font-bold">{trustMetrics?.responseTime || "< 2 Hours"}</strong>
              </p>
              {vendor.createdAt && (
                <p className="flex items-center justify-between">
                  <span className="text-gray-400">Member Since:</span>
                  <strong className="text-gray-800 font-bold">
                    {new Date(vendor.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                  </strong>
                </p>
              )}
            </div>
          </div>

          {/* Hierarchical Location Display Card */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-3">
            <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2 border-b border-gray-100 pb-3">
              <FaMapMarkerAlt className="text-pink-600" /> Business Base Location
            </h3>

            <div className="space-y-2 text-xs text-gray-600">
              {locState && (
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-400">State:</span>
                  <strong className="text-gray-800 font-bold">{locState}</strong>
                </div>
              )}
              {locDistrict && (
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-400">District:</span>
                  <strong className="text-gray-800 font-bold">{locDistrict}</strong>
                </div>
              )}
              {locTehsil && (
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-400">Tehsil / Block:</span>
                  <strong className="text-gray-800 font-bold">{locTehsil}</strong>
                </div>
              )}
              {locCity && (
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-400">City / Village:</span>
                  <strong className="text-gray-800 font-bold">{locCity}</strong>
                </div>
              )}
              {locPincode && (
                <div className="flex justify-between py-1 border-b border-gray-50">
                  <span className="text-gray-400">Pincode:</span>
                  <strong className="text-gray-800 font-bold">{locPincode}</strong>
                </div>
              )}
            </div>

            {vendor.location?.mapUrl && (
              <a
                href={vendor.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
              >
                <FaExternalLinkAlt /> Open on Google Maps
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Services Offered & Customer Reviews */}
        <div className="lg:col-span-8 space-y-10">
          {/* Services Offered Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                  <FaStore className="text-pink-600" /> Services Offered
                </h2>
                <p className="text-gray-500 text-xs mt-0.5">Wedding packages and service listings by this vendor</p>
              </div>
              <span className="text-xs font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                {services.length} Listings
              </span>
            </div>

            {services.length === 0 ? (
              <div className="py-12 text-center text-gray-400">
                This vendor has not published any active services yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {services.map((service) => (
                  <ServiceCard key={service._id} service={{ ...service, vendor }} />
                ))}
              </div>
            )}
          </div>

          {/* Connected Vendor Customer Reviews Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
              <div>
                <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
                  <FaCommentAlt className="text-pink-600" /> Customer Reviews & Ratings
                </h2>
                <p className="text-gray-500 text-xs mt-0.5">Authentic reviews from customers who booked this vendor's services</p>
              </div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                ★ {trustMetrics?.averageRating ? trustMetrics.averageRating.toFixed(1) : "0.0"} ({reviews.length})
              </span>
            </div>

            {reviews.length === 0 ? (
              <div className="py-10 text-center text-gray-400 text-sm">
                No customer reviews published yet for this vendor.
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div key={rev._id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                          {rev.user?.name ? rev.user.name.charAt(0).toUpperCase() : "U"}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-sm">{rev.user?.name || "Verified Customer"}</h4>
                          <span className="text-[11px] text-gray-400">
                            Service: <strong className="text-gray-700">{rev.service?.title || "Booking"}</strong> •{" "}
                            {new Date(rev.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center text-amber-400 text-xs">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <FaStar key={s} className={s <= rev.rating ? "text-amber-400" : "text-gray-200"} />
                        ))}
                      </div>
                    </div>

                    <p className="text-gray-700 text-sm mt-2 leading-relaxed">
                      "{rev.comment}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VendorProfile;

