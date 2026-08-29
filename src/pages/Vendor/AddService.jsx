import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import VendorLayout from "../../components/Vendor/VendorLayout";
import { useToast } from "../../context/ToastContext";
import { FaPlusCircle, FaUpload, FaImage, FaMapMarkerAlt, FaTag, FaList, FaPlus, FaTrash, FaEdit, FaCheck, FaTimes, FaLayerGroup } from "react-icons/fa";

const AddService = () => {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    price: "",
    city: "",
    description: "",
    imageUrl: "",
    advanceAmount: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);

  // Dynamic Options State
  const [options, setOptions] = useState([]);
  const [showOptionForm, setShowOptionForm] = useState(false);
  const [editingOptionIdx, setEditingOptionIdx] = useState(null);
  const [optionForm, setOptionForm] = useState({
    name: "",
    price: "",
    description: "",
    imageUrl: "",
    file: null,
    previewUrl: "",
    isAvailable: true,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      if (res.data.success) {
        setCategories(res.data.categories || []);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  // Option Form Handlers
  const handleOptionChange = (e) => {
    const { name, value, type, checked } = e.target;
    setOptionForm({
      ...optionForm,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleOptionFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setOptionForm({
      ...optionForm,
      file,
      previewUrl: URL.createObjectURL(file),
    });
  };

  const handleSaveOption = () => {
    if (!optionForm.name.trim()) {
      showToast("Option name is required", "error");
      return;
    }
    if (optionForm.price === "" || Number(optionForm.price) < 0) {
      showToast("Option price cannot be negative", "error");
      return;
    }

    const optData = {
      name: optionForm.name.trim(),
      price: Number(optionForm.price),
      description: optionForm.description.trim(),
      image: optionForm.file ? "" : optionForm.imageUrl.trim(),
      file: optionForm.file,
      previewUrl: optionForm.previewUrl || optionForm.imageUrl,
      isAvailable: optionForm.isAvailable,
    };

    if (editingOptionIdx !== null) {
      const updated = [...options];
      updated[editingOptionIdx] = optData;
      setOptions(updated);
      showToast("Option updated", "success");
    } else {
      setOptions([...options, optData]);
      showToast("Option added", "success");
    }

    // Reset option form
    setOptionForm({
      name: "",
      price: "",
      description: "",
      imageUrl: "",
      file: null,
      previewUrl: "",
      isAvailable: true,
    });
    setEditingOptionIdx(null);
    setShowOptionForm(false);
  };

  const handleEditOption = (idx) => {
    const opt = options[idx];
    setOptionForm({
      name: opt.name,
      price: opt.price,
      description: opt.description || "",
      imageUrl: opt.image || "",
      file: opt.file || null,
      previewUrl: opt.previewUrl || opt.image || "",
      isAvailable: opt.isAvailable !== false,
    });
    setEditingOptionIdx(idx);
    setShowOptionForm(true);
  };

  const handleDeleteOption = (idx) => {
    setOptions(options.filter((_, i) => i !== idx));
    showToast("Option removed", "info");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.category || !formData.price || !formData.city) {
      showToast("Please fill in all required fields (Title, Category, Price, City)", "error");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();
      data.append("title", formData.title);
      data.append("category", formData.category);
      data.append("price", formData.price);
      data.append("city", formData.city);
      data.append("description", formData.description);

      if (formData.advanceAmount) {
        data.append("advanceAmount", formData.advanceAmount);
      }

      if (formData.imageUrl) {
        data.append("imageUrl", formData.imageUrl);
      }

      if (image) {
        data.append("image", image);
      }

      // Serialize Options array & append option image files
      const cleanOptions = options.map((opt) => ({
        name: opt.name,
        price: Number(opt.price),
        description: opt.description || "",
        image: opt.file ? "" : opt.image || "",
        isAvailable: opt.isAvailable !== false,
      }));
      data.append("options", JSON.stringify(cleanOptions));

      options.forEach((opt, idx) => {
        if (opt.file) {
          data.append(`option_image_${idx}`, opt.file);
        }
      });

      const token = localStorage.getItem("vendorToken") || localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/services/add",
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (res.data.success) {
        showToast(res.data.message || "Service published successfully!", "success");
        navigate("/vendor/services");
      }
    } catch (error) {
      console.error("Add service error:", error);
      showToast(error.response?.data?.message || "Failed to publish service", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <VendorLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
              <FaPlusCircle className="text-pink-600" /> Add New Service
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Publish a new wedding service package with dynamic add-on options.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-8"
        >
          {/* Basic Details */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
              <FaList className="text-pink-600" /> Basic Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Service Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Royal DJ Sound / Bridal HD Makeup"
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500 bg-white"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Base Service Price (₹) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="e.g. 15000"
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Advance Booking Deposit (₹)
                </label>
                <input
                  type="number"
                  name="advanceAmount"
                  value={formData.advanceAmount}
                  onChange={handleChange}
                  placeholder="Default ₹500 (e.g. 1000)"
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  City / Location *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="e.g. Mumbai, Delhi, Prayagraj"
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
              Description & Inclusions
            </h2>

            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your service package details, inclusions, team size, etc..."
              className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500 resize-none"
            />
          </div>

          {/* Media / Image Upload */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
              <FaImage className="text-pink-600" /> Main Service Image
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Upload Cover Image File
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm bg-gray-50"
                />
              </div>

              <div className="text-center text-xs text-gray-400 font-bold uppercase">OR</div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                  Image URL (Optionally paste image web link)
                </label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:border-pink-500"
                />
              </div>

              {(preview || formData.imageUrl) && (
                <div className="mt-3">
                  <span className="text-xs text-gray-500 font-medium block mb-1">Main Image Preview:</span>
                  <img
                    src={preview || formData.imageUrl}
                    alt="Preview"
                    className="w-48 h-36 object-cover rounded-2xl border border-gray-200 shadow-sm"
                  />
                </div>
              )}
            </div>
          </div>

          {/* DYNAMIC SERVICE OPTIONS / ADD-ONS SECTION */}
          <div className="bg-pink-50/40 p-6 rounded-3xl border border-pink-100 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <FaLayerGroup className="text-pink-600" /> Service Options & Add-ons
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Add custom extra options (e.g. Road Light, Singhasan, Extra Mic, HD Makeup, Drone) with individual prices and images.
                </p>
              </div>

              {!showOptionForm && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingOptionIdx(null);
                    setOptionForm({
                      name: "",
                      price: "",
                      description: "",
                      imageUrl: "",
                      file: null,
                      previewUrl: "",
                      isAvailable: true,
                    });
                    setShowOptionForm(true);
                  }}
                  className="bg-pink-600 hover:bg-pink-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-md shadow-pink-200 transition"
                >
                  <FaPlus /> Add Option
                </button>
              )}
            </div>

            {/* Option Creation / Editing Form */}
            {showOptionForm && (
              <div className="bg-white p-5 rounded-2xl border border-pink-200 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-pink-700 flex items-center justify-between">
                  <span>{editingOptionIdx !== null ? "Edit Option / Add-on" : "Create New Option / Add-on"}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setShowOptionForm(false);
                      setEditingOptionIdx(null);
                    }}
                    className="text-gray-400 hover:text-gray-600 text-xs font-bold"
                  >
                    Cancel ✕
                  </button>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                      Option Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={optionForm.name}
                      onChange={handleOptionChange}
                      placeholder="e.g. Road Light, Singhasan, Extra Speaker"
                      className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-pink-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                      Option Price (₹) *
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={optionForm.price}
                      onChange={handleOptionChange}
                      placeholder="e.g. 3000"
                      className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-pink-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                    Option Description (Optional)
                  </label>
                  <input
                    type="text"
                    name="description"
                    value={optionForm.description}
                    onChange={handleOptionChange}
                    placeholder="Brief detail about what this option includes..."
                    className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-pink-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                      Option Image File
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleOptionFile}
                      className="w-full border border-gray-200 rounded-xl p-2 text-xs bg-gray-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-1">
                      Or Option Image Web URL
                    </label>
                    <input
                      type="url"
                      name="imageUrl"
                      value={optionForm.imageUrl}
                      onChange={handleOptionChange}
                      placeholder="https://..."
                      className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-pink-500"
                    />
                  </div>
                </div>

                {(optionForm.previewUrl || optionForm.imageUrl) && (
                  <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-xl border border-gray-200">
                    <img
                      src={optionForm.previewUrl || optionForm.imageUrl}
                      alt="Option preview"
                      className="w-16 h-12 object-cover rounded-lg"
                    />
                    <span className="text-xs text-gray-500 font-medium">Option Image Preview</span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-gray-700">
                    <input
                      type="checkbox"
                      name="isAvailable"
                      checked={optionForm.isAvailable}
                      onChange={handleOptionChange}
                      className="rounded text-pink-600 focus:ring-pink-500 w-4 h-4"
                    />
                    <span>Available for Booking</span>
                  </label>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowOptionForm(false);
                        setEditingOptionIdx(null);
                      }}
                      className="px-4 py-2 text-xs font-bold text-gray-500 hover:text-gray-700 rounded-xl"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveOption}
                      className="px-5 py-2 text-xs font-bold bg-pink-600 hover:bg-pink-700 text-white rounded-xl shadow-sm transition"
                    >
                      {editingOptionIdx !== null ? "Update Option" : "Save Option"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* List of Added Options */}
            {options.length === 0 ? (
              <div className="text-center py-6 text-xs text-gray-400 font-medium bg-white/60 rounded-2xl border border-dashed border-gray-200">
                No add-on options added yet. Click "+ Add Option" above to define extra choices for customers.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {options.map((opt, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-4 rounded-2xl border border-gray-200 flex items-center justify-between gap-3 shadow-sm hover:border-pink-300 transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {(opt.previewUrl || opt.image) ? (
                        <img
                          src={opt.previewUrl || opt.image}
                          alt={opt.name}
                          className="w-14 h-14 object-cover rounded-xl shrink-0 border border-gray-100"
                        />
                      ) : (
                        <div className="w-14 h-14 bg-pink-100 text-pink-600 rounded-xl shrink-0 flex items-center justify-center font-black text-lg">
                          ₹
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-gray-900 text-sm truncate">{opt.name}</h4>
                          {opt.isAvailable === false && (
                            <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-bold">
                              Unavailable
                            </span>
                          )}
                        </div>
                        <span className="text-sm font-black text-pink-600 block">
                          +₹{Number(opt.price).toLocaleString("en-IN")}
                        </span>
                        {opt.description && (
                          <p className="text-xs text-gray-400 truncate mt-0.5">{opt.description}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleEditOption(idx)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg text-xs transition"
                        title="Edit option"
                      >
                        <FaEdit />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOption(idx)}
                        className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg text-xs transition"
                        title="Delete option"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => navigate("/vendor/services")}
              className="px-6 py-3 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-pink-600 hover:bg-pink-700 text-white rounded-xl text-sm font-bold shadow-md shadow-pink-200 transition disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? "Publishing Service..." : "Publish Service"}
            </button>
          </div>
        </form>
      </div>
    </VendorLayout>
  );
};

export default AddService;