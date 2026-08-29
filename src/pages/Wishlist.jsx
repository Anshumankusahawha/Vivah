import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import { FaHeart, FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useToast } from "../context/ToastContext";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchWishlist();
  }, [token]);

  const fetchWishlist = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setWishlist(res.data.wishlist || []);
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to load wishlist", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = (serviceId) => {
    setWishlist((prev) => prev.filter((s) => s._id !== serviceId));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <FaHeart className="text-pink-600" /> My Saved Wishlist
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Your favorite wedding services saved for easy booking.
            </p>
          </div>

          <Link
            to="/services"
            className="hidden sm:flex items-center gap-2 text-pink-600 hover:text-pink-700 font-semibold text-sm transition"
          >
            <FaArrowLeft /> Browse More Services
          </Link>
        </div>

        {/* Wishlist Items */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : wishlist.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto shadow-sm border border-gray-100 my-12">
            <div className="w-20 h-20 bg-pink-50 text-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              <FaHeart />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Your Wishlist is Empty</h3>
            <p className="text-gray-500 text-sm mb-6">
              Browse our curated wedding services and click the heart icon to save services here!
            </p>
            <Link
              to="/services"
              className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-xl text-sm transition inline-block shadow-md shadow-pink-200"
            >
              Explore Wedding Services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {wishlist.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                isWishlistedInitial={true}
                onWishlistToggle={handleRemoveFromWishlist}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Wishlist;
