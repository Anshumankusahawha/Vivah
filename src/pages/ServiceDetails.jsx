import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import BookingModal from "../components/BookingModal";
import AvailabilityCalendar from "../components/AvailabilityCalendar";
import { FaStar, FaHeart, FaRegHeart, FaMapMarkerAlt, FaUser, FaEnvelope, FaPhone, FaCalendarCheck, FaCommentAlt, FaCheckCircle, FaPlus, FaLayerGroup, FaCheck } from "react-icons/fa";
import { useToast } from "../context/ToastContext";

const ServiceDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [service, setService] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [reviews, setReviews] = useState([]);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [canReview, setCanReview] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);
  const [loading, setLoading] = useState(true);

  // Event Date state synced with AvailabilityCalendar & BookingModal
  const [selectedEventDate, setSelectedEventDate] = useState("");

  // Selected Options State for dynamic price calculation
  const [selectedOptions, setSelectedOptions] = useState([]);

  // Review Form state
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchServiceData();
    fetchReviews();
    if (token) {
      checkWishlistStatus();
      checkReviewEligibility();
    }
  }, [id, token]);

  const fetchServiceData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/services/${id}`);
      if (res.data.success) {
        setService(res.data.service);
        setActiveImage(res.data.service.image || (res.data.service.images && res.data.service.images[0]) || "");
      }
    } catch (error) {
      console.error(error);
      showToast("Service not found", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/reviews/service/${id}`);
      if (res.data.success) {
        setReviews(res.data.reviews || []);
      }
    } catch (error) {
      console.error("Fetch reviews error:", error);
    }
  };

  const checkWishlistStatus = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/wishlist/ids", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setIsWishlisted((res.data.wishlistIds || []).includes(id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const checkReviewEligibility = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/reviews/eligibility/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setCanReview(res.data.canReview);
        setHasReviewed(res.data.hasReviewed);
        if (res.data.review) {
          setRating(res.data.review.rating);
          setComment(res.data.review.comment);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleWishlistToggle = async () => {
    if (!token) {
      showToast("Please log in to add services to your wishlist", "warning");
      navigate("/login");
      return;
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/wishlist/toggle/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        setIsWishlisted(res.data.isWishlisted);
        showToast(res.data.message, "success");
      }
    } catch (error) {
      showToast("Failed to update wishlist", "error");
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      showToast("Please log in to leave a review", "warning");
      return;
    }

    if (!comment.trim()) {
      showToast("Please write a review comment", "error");
      return;
    }

    try {
      setSubmittingReview(true);
      const res = await axios.post(
        "http://localhost:5000/api/reviews",
        { serviceId: id, rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        showToast(res.data.message, "success");
        fetchReviews();
        fetchServiceData();
        setHasReviewed(true);
      }
    } catch (error) {
      showToast(error.response?.data?.message || "Could not submit review", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  // Option selection toggle
  const handleToggleOption = (opt) => {
    const isSelected = selectedOptions.some(
      (item) => (item._id && opt._id && item._id === opt._id) || item.name === opt.name
    );

    if (isSelected) {
      setSelectedOptions(
        selectedOptions.filter(
          (item) => !((item._id && opt._id && item._id === opt._id) || item.name === opt.name)
        )
      );
    } else {
      setSelectedOptions([...selectedOptions, opt]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <Navbar />
        <div className="max-w-6xl mx-auto py-20 px-6 w-full text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
          <p className="mt-4 text-gray-500 font-medium">Loading service details...</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
        <Navbar />
        <div className="max-w-6xl mx-auto py-20 px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800">Service Not Found</h2>
          <Link to="/services" className="mt-4 inline-block bg-pink-600 text-white px-6 py-2.5 rounded-xl font-semibold">
            Back to Services
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const avgRating = service.averageRating || 0;
  const numReviews = service.numReviews || 0;
  const basePrice = Number(service.price || 0);
  const optionsTotal = selectedOptions.reduce((sum, item) => sum + Number(item.price || 0), 0);
  const calculatedTotal = basePrice + optionsTotal;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-6xl mx-auto py-10 px-6 w-full flex-grow">
        {/* Top Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
          <Link to="/services" className="hover:text-pink-600">Services</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{service.category}</span>
          <span>/</span>
          <span className="text-pink-600 font-semibold truncate">{service.title}</span>
        </div>

        {/* Hero Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
          {/* Image Side */}
          <div className="lg:col-span-6 relative flex flex-col gap-4">
            <div className="relative overflow-hidden h-96 sm:h-[420px] rounded-2xl shadow-md">
              <img
                src={
                  activeImage ||
                  service.image ||
                  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
                }
                alt={service.title}
                className="w-full h-full object-cover transition duration-300"
              />
              <button
                onClick={handleWishlistToggle}
                className="absolute top-4 right-4 p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition text-pink-600"
                title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              >
                {isWishlisted ? (
                  <FaHeart className="text-2xl text-pink-600 animate-pulse" />
                ) : (
                  <FaRegHeart className="text-2xl text-gray-600 hover:text-pink-600 transition" />
                )}
              </button>
            </div>

            {/* Gallery Thumbnails */}
            {service.images && service.images.length > 0 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
                {service.images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                      activeImage === imgUrl ? "border-pink-600 ring-2 ring-pink-200" : "border-gray-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Side */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="bg-pink-100 text-pink-700 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {service.category}
                </span>

                <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1 rounded-xl text-sm font-bold text-amber-700">
                  <FaStar className="text-amber-500 text-base" />
                  <span>{avgRating > 0 ? avgRating.toFixed(1) : "New"}</span>
                  <span className="text-gray-400 font-normal">({numReviews} {numReviews === 1 ? "review" : "reviews"})</span>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                {service.title}
              </h1>

              <p className="text-gray-500 font-medium text-base mt-2 flex items-center gap-1.5">
                <FaMapMarkerAlt className="text-pink-500" /> {service.city}
              </p>

              <div className="mt-6 bg-pink-50/60 p-4 rounded-2xl border border-pink-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 block font-medium">Base Service Price</span>
                  <span className="text-3xl font-black text-pink-600">
                    ₹{Number(service.price).toLocaleString("en-IN")}
                  </span>
                </div>

                {selectedOptions.length > 0 && (
                  <div className="text-right">
                    <span className="text-xs text-emerald-700 font-bold block">Selected Total</span>
                    <span className="text-2xl font-black text-emerald-600">
                      ₹{Number(calculatedTotal).toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 text-base leading-relaxed whitespace-pre-line">
                  {service.description || "No description provided."}
                </p>
              </div>

              {/* About the Vendor Info Card */}
              <div className="mt-8 bg-gradient-to-br from-pink-50/50 via-white to-purple-50/30 p-5 rounded-2xl border border-pink-100 shadow-sm">
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                  <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                    <FaUser className="text-pink-600" /> About the Vendor
                  </h3>
                  {service.vendor?._id && (
                    <Link
                      to={`/vendor-profile/${service.vendor._id}`}
                      className="text-xs font-extrabold text-pink-600 hover:text-pink-700 hover:underline flex items-center gap-1"
                    >
                      View Vendor Profile →
                    </Link>
                  )}
                </div>

                <div className="flex items-start gap-4">
                  {/* Vendor Avatar */}
                  <div className="w-16 h-16 rounded-2xl bg-pink-100 border-2 border-white shadow-md overflow-hidden flex items-center justify-center text-pink-600 font-extrabold text-xl shrink-0">
                    {service.vendor?.profileImage ? (
                      <img src={service.vendor.profileImage} alt={service.vendor.name} className="w-full h-full object-cover" />
                    ) : (
                      service.vendor?.name?.charAt(0) || "V"
                    )}
                  </div>

                  <div className="space-y-1 text-xs text-gray-600 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-extrabold text-gray-900 text-sm truncate">
                        {service.vendor?.businessName || service.vendor?.name || "Royal Vendor"}
                      </h4>
                      {(service.vendor?.isVerified || service.vendor?.verificationStatus === "Verified") && (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1">
                          <FaCheckCircle className="text-emerald-600" /> Verified Vendor ✓
                        </span>
                      )}
                    </div>

                    <p className="text-gray-500 font-semibold">By {service.vendor?.name}</p>

                    <div className="flex items-center gap-3 pt-1 text-[11px] text-gray-600 flex-wrap">
                      {(service.vendor?.city || service.vendor?.location?.city?.name) && (
                        <span className="flex items-center gap-1 text-pink-600 font-bold">
                          <FaMapMarkerAlt /> {service.vendor.location?.city?.name || service.vendor.city}
                          {service.vendor.location?.state?.name ? `, ${service.vendor.location.state.name}` : ""}
                        </span>
                      )}

                      {service.vendor?.experienceYears > 0 && (
                        <span className="font-bold text-amber-700">
                          • {service.vendor.experienceYears} Years Exp.
                        </span>
                      )}

                      {avgRating > 0 && (
                        <span className="font-bold text-gray-800 flex items-center gap-0.5">
                          ⭐ {avgRating.toFixed(1)} ({numReviews})
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quick Action Contact Buttons */}
                <div className="flex items-center gap-3 mt-4 pt-3 border-t border-gray-100">
                  {service.vendor?.phone && (
                    <a
                      href={`https://wa.me/${(service.vendor?.whatsappNumber || service.vendor?.phone).replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                        `Hi ${service.vendor?.name}, I saw your service "${service.title}" on Vivah and would like to inquire.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
                    >
                      WhatsApp Vendor
                    </a>
                  )}

                  {service.vendor?.phone && (
                    <a
                      href={`tel:${service.vendor.phone}`}
                      className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-bold py-2 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
                    >
                      Call {service.vendor.phone}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AVAILABLE SERVICE OPTIONS / ADD-ONS SECTION */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between border-b border-gray-100 pb-6 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
                <FaLayerGroup className="text-pink-600" /> Available Add-ons & Options
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Customize your booking by selecting additional service options offered by this vendor.
              </p>
            </div>

            {service.options && service.options.length > 0 && (
              <span className="text-xs font-bold text-pink-600 bg-pink-50 border border-pink-100 px-3 py-1 rounded-full">
                {selectedOptions.length} of {service.options.length} Selected
              </span>
            )}
          </div>

          {/* Options Cards Grid */}
          {!service.options || service.options.length === 0 ? (
            <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center text-sm text-gray-500">
              <p className="font-bold text-gray-800">Base Service Only</p>
              <p className="text-xs text-gray-400 mt-1">No additional add-on options available for this listing. You can proceed with standard booking below.</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {service.options.map((opt, idx) => {
                  const isSelected = selectedOptions.some(
                    (item) => (item._id && opt._id && item._id === opt._id) || item.name === opt.name
                  );

                  return (
                    <div
                      key={opt._id || idx}
                      onClick={() => handleToggleOption(opt)}
                      className={`p-5 rounded-2xl border transition cursor-pointer flex items-center justify-between gap-4 ${
                        isSelected
                          ? "bg-pink-50/60 border-pink-500 shadow-md ring-2 ring-pink-200"
                          : "bg-white border-gray-200 hover:border-pink-300 shadow-sm"
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        {opt.image ? (
                          <img
                            src={opt.image}
                            alt={opt.name}
                            className="w-16 h-16 object-cover rounded-xl shrink-0 border border-gray-200 shadow-sm"
                          />
                        ) : (
                          <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-xl shrink-0 flex items-center justify-center font-black text-xl shadow-inner">
                            ₹
                          </div>
                        )}

                        <div className="min-w-0">
                          <h4 className="font-bold text-gray-900 text-base truncate">{opt.name}</h4>
                          <span className="text-base font-black text-pink-600 block mt-0.5">
                            +₹{Number(opt.price).toLocaleString("en-IN")}
                          </span>
                          {opt.description && (
                            <p className="text-xs text-gray-500 line-clamp-2 mt-1">{opt.description}</p>
                          )}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleOption(opt);
                          }}
                          className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                            isSelected
                              ? "bg-pink-600 text-white shadow-md shadow-pink-200"
                              : "bg-gray-100 hover:bg-pink-50 hover:text-pink-600 text-gray-700 border border-gray-200"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <FaCheck /> Selected
                            </>
                          ) : (
                            <>
                              <FaPlus /> Select
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Price Breakdown Box */}
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6 rounded-3xl shadow-lg space-y-3">
                <div className="flex items-center justify-between border-b border-gray-700 pb-3">
                  <h4 className="font-bold text-sm text-pink-400 uppercase tracking-wider flex items-center gap-2">
                    <FaLayerGroup /> Dynamic Price Breakdown
                  </h4>
                  <span className="text-xs text-gray-400">Live Calculation</span>
                </div>

                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Base Service Package ({service.title})</span>
                    <span className="font-bold text-white">₹{Number(basePrice).toLocaleString("en-IN")}</span>
                  </div>

                  {selectedOptions.map((opt, i) => (
                    <div key={i} className="flex justify-between text-xs text-pink-200 pl-4 border-l-2 border-pink-500">
                      <span>✓ {opt.name}</span>
                      <span className="font-semibold">+₹{Number(opt.price).toLocaleString("en-IN")}</span>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-gray-700 flex justify-between items-center text-lg">
                    <span className="font-extrabold text-white">Total Calculated Price</span>
                    <span className="text-2xl font-black text-pink-400">
                      ₹{Number(calculatedTotal).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Booking Section */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 space-y-8">
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2 flex items-center gap-2">
              <FaCalendarCheck className="text-pink-600" /> Check Date Availability & Book Service
            </h2>
            <p className="text-gray-500 text-sm">
              Select your event date on the interactive calendar below to check vendor availability before submitting your booking.
            </p>
          </div>

          {/* Interactive Availability Calendar */}
          <AvailabilityCalendar
            vendorId={service.vendor?._id}
            selectedDate={selectedEventDate}
            onDateSelect={(dateStr) => setSelectedEventDate(dateStr)}
          />

          {/* Booking Request Form */}
          <BookingModal
            serviceId={service._id}
            vendorId={service.vendor?._id}
            selectedOptions={selectedOptions}
            basePrice={basePrice}
            totalAmount={calculatedTotal}
            selectedEventDate={selectedEventDate}
            onDateChange={(dateStr) => setSelectedEventDate(dateStr)}
            onSuccess={fetchServiceData}
          />
        </div>

        {/* Reviews & Ratings Section */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between border-b border-gray-100 pb-6 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
                <FaCommentAlt className="text-pink-600" /> Customer Reviews & Ratings
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Verified reviews from customers who have booked this service.
              </p>
            </div>

            <div className="text-right">
              <span className="text-3xl font-black text-gray-900">{avgRating > 0 ? avgRating.toFixed(1) : "0.0"}</span>
              <div className="flex items-center justify-end text-amber-400 text-sm my-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} className={star <= Math.round(avgRating) ? "text-amber-400" : "text-gray-200"} />
                ))}
              </div>
              <span className="text-xs text-gray-400 font-medium">{numReviews} ratings</span>
            </div>
          </div>

          {/* Add Review Form */}
          {token && canReview && (
            <form onSubmit={handleReviewSubmit} className="mb-8 bg-pink-50/50 p-6 rounded-2xl border border-pink-100">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {hasReviewed ? "Update Your Review" : "Leave a Review"}
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Rate your experience and help others plan their dream wedding.
              </p>

              {/* Star Rating Selection */}
              <div className="flex items-center gap-2 mb-4">
                <span className="text-sm font-semibold text-gray-700 mr-2">Your Rating:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="text-2xl transition hover:scale-110 focus:outline-none"
                  >
                    <FaStar className={star <= rating ? "text-amber-400" : "text-gray-300"} />
                  </button>
                ))}
                <span className="text-sm font-bold text-amber-700 ml-2">{rating} Stars</span>
              </div>

              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share details of your experience with this vendor..."
                rows="3"
                required
                className="w-full p-4 border border-gray-200 rounded-xl bg-white focus:outline-none focus:border-pink-500 text-sm"
              />

              <button
                type="submit"
                disabled={submittingReview}
                className="mt-3 bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition shadow-md shadow-pink-200"
              >
                {submittingReview ? "Submitting..." : hasReviewed ? "Update Review" : "Submit Review"}
              </button>
            </form>
          )}

          {!token && (
            <div className="bg-gray-50 p-4 rounded-xl text-center text-sm text-gray-600 mb-6">
              Please <Link to="/login" className="text-pink-600 font-bold hover:underline">Log In</Link> as a customer to leave a review.
            </div>
          )}

          {token && !canReview && (
            <div className="bg-blue-50 p-4 rounded-xl text-xs text-blue-700 mb-6 border border-blue-100">
              💡 <strong>Note:</strong> Reviews can only be submitted by customers who have booked this service.
            </div>
          )}

          {/* Reviews List */}
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <p className="text-sm">No reviews yet for this service. Be the first to review after booking!</p>
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev._id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold flex items-center justify-center text-base shadow-sm">
                        {rev.user?.name ? rev.user.name.charAt(0).toUpperCase() : "U"}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm">{rev.user?.name || "Verified Customer"}</h4>
                        <span className="text-[11px] text-gray-400">
                          {new Date(rev.createdAt).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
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
              ))
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ServiceDetails;