import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 mt-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company */}
        <div>
          <h2 className="text-3xl font-extrabold text-white mb-3">
            Vivah<span className="text-pink-600">.</span>
          </h2>

          <p className="text-gray-400 leading-relaxed text-sm">
            Your premier wedding service booking platform. Discover top-rated banquet halls, caterers, photographers, and decorators for your dream wedding.
          </p>

          <div className="flex gap-3 mt-6">
            <a href="#" className="bg-gray-900 p-2.5 rounded-full hover:bg-pink-600 hover:text-white transition">
              <FaFacebookF />
            </a>

            <a href="#" className="bg-gray-900 p-2.5 rounded-full hover:bg-pink-600 hover:text-white transition">
              <FaInstagram />
            </a>

            <a href="#" className="bg-gray-900 p-2.5 rounded-full hover:bg-pink-600 hover:text-white transition">
              <FaTwitter />
            </a>

            <a href="#" className="bg-gray-900 p-2.5 rounded-full hover:bg-pink-600 hover:text-white transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-2.5 text-sm text-gray-400">
            <li><Link to="/" className="hover:text-pink-500 transition">Home</Link></li>
            <li><Link to="/services" className="hover:text-pink-500 transition">Wedding Services</Link></li>
            <li><Link to="/wishlist" className="hover:text-pink-500 transition">My Wishlist</Link></li>
            <li><Link to="/my-bookings" className="hover:text-pink-500 transition">My Bookings</Link></li>
          </ul>
        </div>

        {/* Vendor Portal */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">
            Vendor Portal
          </h3>

          <ul className="space-y-2.5 text-sm text-gray-400">
            <li><Link to="/vendor/login" className="hover:text-pink-500 transition">Vendor Login</Link></li>
            <li><Link to="/vendor/register" className="hover:text-pink-500 transition">Register as Vendor</Link></li>
            <li><Link to="/vendor/dashboard" className="hover:text-pink-500 transition">Vendor Dashboard</Link></li>
            <li><Link to="/admin/dashboard" className="hover:text-amber-500 transition">Admin Panel</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4">
            Contact Us
          </h3>

          <div className="space-y-3 text-sm text-gray-400">
            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-pink-500 shrink-0" />
              Prayagraj, Uttar Pradesh, India
            </p>

            <p className="flex items-center gap-3">
              <FaPhoneAlt className="text-emerald-500 shrink-0" />
              +91 98765 43210
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope className="text-rose-500 shrink-0" />
              support@vivah.com
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-900 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2026 Vivah Weddings. All Rights Reserved.</p>
          <div className="flex gap-6 mt-2 md:mt-0">
            <a href="#" className="hover:text-gray-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300">Terms of Service</a>
            <a href="#" className="hover:text-gray-300">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;