import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import VendorLayout from "../../components/Vendor/VendorLayout";
import { FaEdit, FaTrash, FaEye, FaPlus, FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const MyServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const token = localStorage.getItem("vendorToken") || localStorage.getItem("token");

  useEffect(() => {
    fetchServices();
  }, [token]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/services/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.data.success) {
        setServices(res.data.services || []);
      }
    } catch (error) {
      console.error(error);
      showToast("Failed to load services", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service listing?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/api/services/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        showToast(res.data.message || "Service deleted successfully", "success");
        fetchServices();
      }
    } catch (error) {
      console.error(error);
      showToast(error.response?.data?.message || "Delete failed", "error");
    }
  };

  return (
    <VendorLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">My Published Services</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your active wedding packages and listings.</p>
        </div>

        <Link
          to="/vendor/add-service"
          className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-3 rounded-xl flex items-center gap-2 font-semibold text-sm shadow-md shadow-pink-200 transition"
        >
          <FaPlus /> Add New Service
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400 font-medium">Loading Services...</div>
      ) : services.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-12 text-center max-w-md mx-auto my-8">
          <h2 className="text-xl font-bold text-gray-900 mb-2">No Services Found</h2>
          <p className="text-gray-500 text-sm mb-6">
            Click on Add Service to publish your first wedding service package.
          </p>
          <Link
            to="/vendor/add-service"
            className="bg-pink-600 text-white px-6 py-3 rounded-xl font-semibold text-sm inline-block shadow-md shadow-pink-200"
          >
            Add First Service
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {services.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition duration-300 flex flex-col justify-between"
            >
              <div>
                <img
                  src={
                    item.image ||
                    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80"
                  }
                  alt={item.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">
                  <span className="bg-pink-50 text-pink-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                    {item.category}
                  </span>

                  <h2 className="text-xl font-bold text-gray-900 mt-2">{item.title}</h2>

                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <FaMapMarkerAlt /> {item.city}
                  </p>

                  <div className="flex items-center justify-between mt-4">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase block">Base Price</span>
                      <p className="text-2xl font-black text-pink-600">
                        ₹{Number(item.price).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg">
                        <FaStar /> {item.averageRating > 0 ? item.averageRating.toFixed(1) : "New"}
                      </div>
                      <span className="text-xs font-bold text-pink-600 bg-pink-50 px-2.5 py-0.5 rounded-full border border-pink-100">
                        {item.options?.length || 0} {item.options?.length === 1 ? "Option" : "Options"}
                      </span>
                    </div>
                  </div>

                  {/* Options Preview */}
                  {item.options && item.options.length > 0 ? (
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">Available Add-ons Preview</span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.options.slice(0, 3).map((opt, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 text-[11px] font-medium px-2 py-0.5 rounded-md border border-gray-200">
                            {opt.name} (+₹{Number(opt.price).toLocaleString("en-IN")})
                          </span>
                        ))}
                        {item.options.length > 3 && (
                          <span className="text-[11px] font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-md">
                            +{item.options.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400 italic mt-3 pt-2 border-t border-gray-100">
                      No additional options added.
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 flex items-center justify-between gap-3">
                <button
                  onClick={() => navigate(`/service/${item._id}`)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                  title="Preview Details"
                >
                  <FaEye /> View
                </button>

                <button
                  onClick={() => navigate(`/vendor/edit-service/${item._id}`)}
                  className="flex-1 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                  title="Edit Service"
                >
                  <FaEdit /> Edit
                </button>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="p-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold rounded-xl text-xs transition"
                  title="Delete Service"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </VendorLayout>
  );
};

export default MyServices;