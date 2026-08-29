import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import { getStates, getDistricts, getTehsils, getCities } from "../data/locationData";
import { FaSearch, FaFilter, FaUndo, FaSlidersH, FaLayerGroup, FaMapMarkerAlt, FaTag, FaChevronDown, FaBuilding, FaCompass } from "react-icons/fa";

const Services = () => {
  const [services, setServices] = useState([]);
  const [categoriesList, setCategoriesList] = useState(["All"]);
  const [loading, setLoading] = useState(true);
  const [wishlistIds, setWishlistIds] = useState([]);

  // Hierarchical Location Dropdown States
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);
  const [citiesList, setCitiesList] = useState([]);

  // Filter States
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [state, setState] = useState("");
  const [district, setDistrict] = useState("");
  const [tehsil, setTehsil] = useState("");
  const [city, setCity] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [eventDate, setEventDate] = useState("");

  const todayStr = new Date().toISOString().split("T")[0];
  const token = localStorage.getItem("token");

  useEffect(() => {
    setStatesList(getStates());
  }, []);

  useEffect(() => {
    if (state) {
      setDistrictsList(getDistricts(state));
    } else {
      setDistrictsList([]);
      setDistrict("");
      setTehsil("");
      setCity("");
    }
  }, [state]);

  useEffect(() => {
    if (state && district) {
      setTehsilsList(getTehsils(state, district));
    } else {
      setTehsilsList([]);
      setTehsil("");
      setCity("");
    }
  }, [state, district]);

  useEffect(() => {
    if (state && district && tehsil) {
      setCitiesList(getCities(state, district, tehsil));
    } else {
      setCitiesList([]);
      setCity("");
    }
  }, [state, district, tehsil]);

  // Fetch Dynamic Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/categories");
        if (res.data.success && res.data.categories) {
          const catNames = ["All", ...res.data.categories.map((c) => c.name)];
          setCategoriesList(catNames);
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch Wishlist IDs if logged in
  useEffect(() => {
    const fetchWishlistIds = async () => {
      if (!token) return;
      try {
        const res = await axios.get("http://localhost:5000/api/wishlist/ids", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.success) {
          setWishlistIds(res.data.wishlistIds || []);
        }
      } catch (err) {
        console.error("Error fetching wishlist IDs:", err);
      }
    };
    fetchWishlistIds();
  }, [token]);

  // Fetch Services from API
  const fetchServices = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (category && category !== "All") params.append("category", category);
      if (state && state !== "All") params.append("state", state);
      if (district && district !== "All") params.append("district", district);
      if (tehsil && tehsil !== "All") params.append("tehsil", tehsil);
      if (city && city !== "All") params.append("city", city);
      if (minPrice) params.append("minPrice", minPrice);
      if (maxPrice) params.append("maxPrice", maxPrice);
      if (sortBy) params.append("sortBy", sortBy);
      if (eventDate) params.append("eventDate", eventDate);

      const res = await axios.get(`http://localhost:5000/api/services?${params.toString()}`);
      if (res.data.success) {
        setServices(res.data.services || []);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, [category, sortBy, state, district, tehsil, city, eventDate]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchServices();
  };

  const handleClearFilters = () => {
    setSearch("");
    setCategory("All");
    setState("");
    setDistrict("");
    setTehsil("");
    setCity("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("newest");
    setEventDate("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-pink-700 via-rose-600 to-purple-700 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
            Explore Wedding Services
          </h1>
          <p className="text-pink-100 text-lg max-w-2xl mx-auto">
            Book top-rated venues, photographers, caterers, and decorators filtered by state, district, and tehsil.
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-8 max-w-3xl mx-auto flex items-center bg-white rounded-2xl p-2 shadow-2xl text-gray-800 border border-white/20"
          >
            <div className="flex items-center pl-4 pr-2 text-gray-400">
              <FaSearch className="text-xl text-pink-600" />
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by vendor, title, or service details..."
              className="w-full py-3 px-2 focus:outline-none text-base bg-transparent"
            />
            <button
              type="submit"
              className="bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-xl transition duration-300 shadow-md shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 py-10 w-full flex-grow">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition shrink-0 whitespace-nowrap cursor-pointer ${
                category === cat
                  ? "bg-pink-600 text-white shadow-lg shadow-pink-200"
                  : "bg-white text-gray-600 hover:bg-pink-50 hover:text-pink-600 border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Hierarchical Location Filter Controls Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="text-sm font-extrabold text-gray-900 flex items-center gap-2">
              <FaMapMarkerAlt className="text-pink-600" /> Hierarchical Location Filter
            </h3>
            {(state || district || tehsil || city) && (
              <span className="text-xs text-pink-600 font-bold bg-pink-50 px-2.5 py-1 rounded-full border border-pink-100">
                {[state, district, tehsil, city].filter(Boolean).join(" → ")}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {/* State Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                State
              </label>
              <select
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-pink-500"
              >
                <option value="">All States</option>
                {statesList.map((st) => (
                  <option key={st.code} value={st.name}>
                    {st.name}
                  </option>
                ))}
              </select>
            </div>

            {/* District Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                District
              </label>
              <select
                value={district}
                disabled={!state}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-pink-500 disabled:bg-gray-50 disabled:text-gray-400"
              >
                <option value="">{state ? "All Districts" : "Select State First"}</option>
                {districtsList.map((dt) => (
                  <option key={dt.code} value={dt.name}>
                    {dt.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Tehsil Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Tehsil / Block
              </label>
              <select
                value={tehsil}
                disabled={!district}
                onChange={(e) => setTehsil(e.target.value)}
                className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-pink-500 disabled:bg-gray-50 disabled:text-gray-400"
              >
                <option value="">{district ? "All Tehsils" : "Select District First"}</option>
                {tehsilsList.map((th) => (
                  <option key={th.code} value={th.name}>
                    {th.name}
                  </option>
                ))}
              </select>
            </div>

            {/* City / Village Filter */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                City / Village
              </label>
              {citiesList.length > 0 ? (
                <select
                  value={city}
                  disabled={!tehsil}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-pink-500 disabled:bg-gray-50 disabled:text-gray-400"
                >
                  <option value="">All Cities / Villages</option>
                  {citiesList.map((ct) => (
                    <option key={ct.name} value={ct.name}>
                      {ct.name}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City name..."
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
              )}
            </div>
          </div>

          {/* Secondary Price, Event Date & Sorting Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t border-gray-100 items-end">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <FaCompass className="text-pink-500" /> Filter Available Date
              </label>
              <input
                type="date"
                min={todayStr}
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500 bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <FaTag className="text-pink-500" /> Price Range (₹)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="w-1/2 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="w-1/2 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-pink-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <FaSlidersH className="text-pink-500" /> Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3.5 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:border-pink-500"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Highest Rated</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={fetchServices}
                className="flex-1 bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FaFilter /> Apply Filter
              </button>

              <button
                onClick={handleClearFilters}
                className="p-2.5 text-gray-500 hover:text-rose-600 bg-gray-100 hover:bg-rose-50 border border-gray-200 rounded-xl transition cursor-pointer"
                title="Reset All Filters"
              >
                <FaUndo />
              </button>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600 text-sm font-medium">
            Showing <span className="font-bold text-gray-900">{services.length}</span> services
          </p>
        </div>

        {/* Services Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-80 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto shadow-sm border border-gray-100 my-8">
            <FaLayerGroup className="text-5xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Services Found</h3>
            <p className="text-gray-500 text-sm mb-6">
              We couldn't find any services matching your search criteria. Try adjusting your filters.
            </p>
            <button
              onClick={handleClearFilters}
              className="bg-pink-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-pink-700 transition"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard
                key={service._id}
                service={service}
                isWishlistedInitial={wishlistIds.includes(service._id)}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Services;