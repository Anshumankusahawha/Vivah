import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaStar, FaMapMarkerAlt } from "react-icons/fa";
import axios from "axios";
import { useToast } from "../context/ToastContext";

const ServiceCard = ({ service, isWishlistedInitial = false, onWishlistToggle }) => {
  const [isWishlisted, setIsWishlisted] = useState(isWishlistedInitial);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    setIsWishlisted(isWishlistedInitial);
  }, [isWishlistedInitial]);

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const token = localStorage.getItem("token");
    if (!token) {
      showToast("Please log in to save services to your wishlist", "warning");
      navigate("/login");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `http://localhost:5000/api/wishlist/toggle/${service._id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setIsWishlisted(res.data.isWishlisted);
        showToast(res.data.message, "success");
        if (onWishlistToggle) {
          onWishlistToggle(service._id, res.data.isWishlisted);
        }
      }
    } catch (error) {
      console.error(error);
      showToast("Could not update wishlist", "error");
    } finally {
      setLoading(false);
    }
  };

  const avgRating = service.averageRating || 0;
  const numReviews = service.numReviews || 0;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden hover:shadow-xl transition duration-300 group flex flex-col justify-between relative">
      <div>
        {/* Image Container */}
        <div className="relative overflow-hidden h-56">
          <img
            src={
              service.image ||
              "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80"
            }
            alt={service.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          {/* Category Tag */}
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-pink-700 px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            {service.category}
          </span>

          {/* Verified Vendor Badge */}
          {(service.vendor?.isVerified || service.vendor?.verificationStatus === "Verified") && (
            <span className="absolute bottom-4 left-4 bg-blue-600/90 backdrop-blur-md text-white px-2.5 py-0.5 rounded-full text-xs font-bold shadow-md flex items-center gap-1">
              Verified Vendor ✓
            </span>
          )}

          {/* Wishlist Heart Button */}
          <button
            onClick={handleWishlistToggle}
            disabled={loading}
            className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-md hover:bg-white transition text-pink-600 focus:outline-none"
            title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
          >
            {isWishlisted ? (
              <FaHeart className="text-xl text-pink-600 animate-pulse" />
            ) : (
              <FaRegHeart className="text-xl text-gray-600 hover:text-pink-600 transition" />
            )}
          </button>
        </div>

        {/* Details Container */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
              <FaMapMarkerAlt className="text-pink-500" /> {service.city}
            </span>

            {/* Rating Badge */}
            <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg text-xs font-bold text-amber-700">
              <FaStar className="text-amber-500" />
              <span>{avgRating > 0 ? avgRating.toFixed(1) : "New"}</span>
              {numReviews > 0 && <span className="text-gray-400 font-normal">({numReviews})</span>}
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-900 group-hover:text-pink-600 transition line-clamp-1">
            {service.title}
          </h3>

          <p className="text-gray-500 text-sm mt-1 line-clamp-2 leading-relaxed">
            {service.description || "Premium wedding service for your special day."}
          </p>
        </div>
      </div>

      {/* Footer / Price & Actions */}
      <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-gray-50 mt-auto">
        <div>
          <span className="text-xs text-gray-400 block font-medium">Starting from</span>
          <span className="text-2xl font-extrabold text-pink-600">
            ₹{Number(service.price).toLocaleString("en-IN")}
          </span>
        </div>

        <Link
          to={`/service/${service._id}`}
          className="bg-gradient-to-r from-pink-600 to-rose-500 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:from-pink-700 hover:to-rose-600 transition shadow-md shadow-pink-200"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;