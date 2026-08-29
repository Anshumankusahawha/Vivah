import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../../components/navbar";
import Footer from "../../components/Footer";
import {
  FaFolderPlus,
  FaEdit,
  FaTrash,
  FaCheckCircle,
  FaTimesCircle,
  FaPlus,
  FaLayerGroup,
  FaSpinner,
} from "react-icons/fa";
import { useToast } from "../../context/ToastContext";

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    icon: "FaConciergeBell",
    description: "",
    imageUrl: "",
    isActive: true,
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/categories/admin", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setCategories(res.data.categories);
      }
    } catch (error) {
      console.error(error);
      showToast("Could not load categories", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name || "",
        icon: category.icon || "FaConciergeBell",
        description: category.description || "",
        imageUrl: category.image || "",
        isActive: category.isActive !== undefined ? category.isActive : true,
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: "",
        icon: "FaConciergeBell",
        description: "",
        imageUrl: "",
        isActive: true,
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast("Category name is required", "error");
      return;
    }

    try {
      setSubmitting(true);
      if (editingCategory) {
        const res = await axios.put(
          `http://localhost:5000/api/categories/admin/${editingCategory._id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.data.success) {
          showToast("Category updated successfully", "success");
          fetchCategories();
          setShowModal(false);
        }
      } else {
        const res = await axios.post(
          "http://localhost:5000/api/categories/admin",
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.data.success) {
          showToast("Category created successfully", "success");
          fetchCategories();
          setShowModal(false);
        }
      }
    } catch (error) {
      console.error(error);
      showToast(error.response?.data?.message || "Operation failed", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/api/categories/admin/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        showToast("Category deleted successfully", "success");
        setCategories(categories.filter((c) => c._id !== id));
      }
    } catch (error) {
      showToast("Failed to delete category", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white rounded-3xl p-8 mb-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FaLayerGroup className="text-4xl" />
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Service Categories</h1>
              <p className="text-amber-100 text-sm mt-0.5">
                Create & manage wedding service categories for vendor listings & search filters.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleOpenModal()}
            className="bg-white text-amber-700 px-5 py-2.5 rounded-xl font-bold hover:bg-amber-50 transition shadow-md flex items-center gap-2 text-sm"
          >
            <FaPlus /> Add Category
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8">
          <Link
            to="/admin/dashboard"
            className="px-5 py-2.5 rounded-full font-medium text-sm bg-white text-gray-700 hover:bg-amber-50 border border-gray-200 shrink-0 transition"
          >
            Dashboard
          </Link>
          <Link
            to="/admin/categories"
            className="px-5 py-2.5 rounded-full font-bold text-sm bg-amber-600 text-white shadow-md shrink-0"
          >
            Manage Categories
          </Link>
          <Link
            to="/admin/users"
            className="px-5 py-2.5 rounded-full font-medium text-sm bg-white text-gray-700 hover:bg-amber-50 border border-gray-200 shrink-0 transition"
          >
            Users & Vendors
          </Link>
          <Link
            to="/admin/services"
            className="px-5 py-2.5 rounded-full font-medium text-sm bg-white text-gray-700 hover:bg-amber-50 border border-gray-200 shrink-0 transition"
          >
            Services
          </Link>
          <Link
            to="/admin/bookings"
            className="px-5 py-2.5 rounded-full font-medium text-sm bg-white text-gray-700 hover:bg-amber-50 border border-gray-200 shrink-0 transition"
          >
            Bookings
          </Link>
        </div>

        {/* Categories Grid */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading categories...</div>
        ) : categories.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <FaFolderPlus className="text-5xl text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-700">No categories found</h3>
            <p className="text-gray-400 text-sm mt-1 mb-4">Click below to add your first category.</p>
            <button
              onClick={() => handleOpenModal()}
              className="bg-amber-600 text-white px-5 py-2 rounded-xl text-sm font-semibold hover:bg-amber-700"
            >
              Add Category
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-32 w-full rounded-xl overflow-hidden mb-3 bg-gray-100">
                    <img
                      src={cat.image || "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80"}
                      alt={cat.name}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute top-2 right-2 px-2.5 py-1 text-xs font-bold rounded-full text-white ${
                        cat.isActive ? "bg-emerald-500" : "bg-gray-400"
                      }`}
                    >
                      {cat.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">{cat.name}</h3>
                  <p className="text-xs text-gray-500 line-clamp-2 mt-1 mb-3">
                    {cat.description || "No description provided."}
                  </p>
                </div>

                <div>
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 mb-3">
                    <span>Services in category:</span>
                    <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                      {cat.serviceCount || 0}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleOpenModal(cat)}
                      className="flex-1 bg-gray-100 text-gray-700 py-1.5 rounded-xl font-semibold hover:bg-amber-50 hover:text-amber-700 transition text-xs flex items-center justify-center gap-1"
                    >
                      <FaEdit /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="bg-rose-50 text-rose-600 p-2 rounded-xl hover:bg-rose-100 transition text-xs"
                      title="Delete category"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal for Add / Edit */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl animate-fade-in">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                {editingCategory ? "Edit Category" : "Add New Category"}
              </h2>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Photography, Catering"
                    className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Brief overview of services in this category"
                    className="w-full border border-gray-200 rounded-xl p-2.5 text-sm focus:outline-none focus:border-amber-500 h-20 resize-none"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="isActiveToggle"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="w-4 h-4 text-amber-600 rounded"
                  />
                  <label htmlFor="isActiveToggle" className="text-sm text-gray-700 font-medium cursor-pointer">
                    Category Active
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 mt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-amber-600 text-white px-5 py-2 rounded-xl font-bold text-sm hover:bg-amber-700 transition flex items-center gap-2"
                  >
                    {submitting && <FaSpinner className="animate-spin" />}
                    {editingCategory ? "Save Changes" : "Create Category"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ManageCategories;
