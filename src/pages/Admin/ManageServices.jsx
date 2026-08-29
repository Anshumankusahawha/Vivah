import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import { FaBoxOpen, FaTrash, FaArrowLeft, FaMapMarkerAlt } from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchServices();
  }, [token]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/services", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setServices(res.data.services || []);
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to fetch services", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteService = async (serviceId) => {
    if (!window.confirm("Are you sure you want to delete this service listing?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/api/admin/services/${serviceId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        showToast("Service deleted by admin", "success");
        setServices(services.filter((s) => s._id !== serviceId));
      }
    } catch (error) {
      showToast("Failed to delete service", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
              <FaBoxOpen className="text-pink-600" /> Manage All Services
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Audit all published services on Vivah and delete inappropriate listings.
            </p>
          </div>

          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 text-amber-600 font-semibold text-sm hover:underline"
          >
            <FaArrowLeft /> Back to Admin Dashboard
          </Link>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="p-12 text-center text-gray-400">Loading service listings...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between">
                <div>
                  <img
                    src={service.image || "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"}
                    alt={service.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-5">
                    <span className="bg-pink-50 text-pink-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                      {service.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mt-2">{service.title}</h3>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                      <FaMapMarkerAlt /> {service.city} • Vendor: {service.vendor?.name || "N/A"}
                    </p>
                    <p className="text-xl font-black text-pink-600 mt-3">
                      ₹{Number(service.price).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => handleDeleteService(service._id)}
                    className="w-full bg-rose-50 text-rose-600 hover:bg-rose-100 font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition"
                  >
                    <FaTrash /> Remove Listing
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ManageServices;
