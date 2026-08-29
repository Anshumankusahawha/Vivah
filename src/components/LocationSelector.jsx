import React, { useState, useEffect } from "react";
import { getStates, getDistricts, getTehsils, getCities } from "../data/locationData";
import { FaMapMarkerAlt, FaGlobeAsia, FaBuilding, FaMapPin, FaCompass } from "react-icons/fa";

const LocationSelector = ({
  selectedState = "",
  selectedDistrict = "",
  selectedTehsil = "",
  selectedCity = "",
  pincode = "",
  address = "",
  onChange,
  showAddressField = true,
  showPincodeField = true,
  layout = "grid", // "grid" or "stacked"
  theme = "pink", // "pink" or "amber"
}) => {
  const [statesList, setStatesList] = useState([]);
  const [districtsList, setDistrictsList] = useState([]);
  const [tehsilsList, setTehsilsList] = useState([]);
  const [citiesList, setCitiesList] = useState([]);

  // Custom city input mode toggle if user city isn't in dropdown
  const [customCityMode, setCustomCityMode] = useState(false);

  useEffect(() => {
    setStatesList(getStates());
  }, []);

  useEffect(() => {
    if (selectedState) {
      const dists = getDistricts(selectedState);
      setDistrictsList(dists);
    } else {
      setDistrictsList([]);
    }
  }, [selectedState]);

  useEffect(() => {
    if (selectedState && selectedDistrict) {
      const ths = getTehsils(selectedState, selectedDistrict);
      setTehsilsList(ths);
    } else {
      setTehsilsList([]);
    }
  }, [selectedState, selectedDistrict]);

  useEffect(() => {
    if (selectedState && selectedDistrict && selectedTehsil) {
      const cts = getCities(selectedState, selectedDistrict, selectedTehsil);
      setCitiesList(cts);
    } else {
      setCitiesList([]);
    }
  }, [selectedState, selectedDistrict, selectedTehsil]);

  const focusBorderColor = theme === "amber" ? "focus:border-amber-500" : "focus:border-pink-500";
  const iconColor = theme === "amber" ? "text-amber-500" : "text-pink-500";

  return (
    <div className="space-y-4">
      {/* Country (Default India) */}
      <div className={layout === "grid" ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4"}>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <FaGlobeAsia className={iconColor} /> Country
          </label>
          <input
            type="text"
            value="India"
            disabled
            className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 cursor-not-allowed"
          />
        </div>

        {/* State Selection */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <FaMapMarkerAlt className={iconColor} /> State <span className="text-rose-500">*</span>
          </label>
          <select
            value={selectedState}
            onChange={(e) => {
              const val = e.target.value;
              onChange({
                stateName: val,
                districtName: "",
                tehsilName: "",
                cityName: "",
              });
            }}
            className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none ${focusBorderColor}`}
          >
            <option value="">Select State</option>
            {statesList.map((st) => (
              <option key={st.code} value={st.name}>
                {st.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={layout === "grid" ? "grid grid-cols-1 sm:grid-cols-3 gap-4" : "space-y-4"}>
        {/* District Selection */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <FaBuilding className={iconColor} /> District <span className="text-rose-500">*</span>
          </label>
          <select
            value={selectedDistrict}
            disabled={!selectedState}
            onChange={(e) => {
              const val = e.target.value;
              onChange({
                districtName: val,
                tehsilName: "",
                cityName: "",
              });
            }}
            className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none ${focusBorderColor} disabled:bg-gray-50 disabled:text-gray-400`}
          >
            <option value="">{selectedState ? "Select District" : "Select State First"}</option>
            {districtsList.map((dt) => (
              <option key={dt.code} value={dt.name}>
                {dt.name}
              </option>
            ))}
          </select>
        </div>

        {/* Tehsil Selection */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <FaCompass className={iconColor} /> Tehsil / Block <span className="text-rose-500">*</span>
          </label>
          <select
            value={selectedTehsil}
            disabled={!selectedDistrict}
            onChange={(e) => {
              const val = e.target.value;
              onChange({
                tehsilName: val,
                cityName: "",
              });
            }}
            className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none ${focusBorderColor} disabled:bg-gray-50 disabled:text-gray-400`}
          >
            <option value="">{selectedDistrict ? "Select Tehsil" : "Select District First"}</option>
            {tehsilsList.map((th) => (
              <option key={th.code} value={th.name}>
                {th.name}
              </option>
            ))}
          </select>
        </div>

        {/* City / Village Selection */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
              <FaMapPin className={iconColor} /> City / Village <span className="text-rose-500">*</span>
            </label>
            {selectedTehsil && (
              <button
                type="button"
                onClick={() => setCustomCityMode(!customCityMode)}
                className="text-[11px] font-bold text-pink-600 hover:underline"
              >
                {customCityMode ? "Select from list" : "+ Enter custom"}
              </button>
            )}
          </div>

          {!customCityMode && citiesList.length > 0 ? (
            <select
              value={selectedCity}
              disabled={!selectedTehsil}
              onChange={(e) => onChange({ cityName: e.target.value })}
              className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none ${focusBorderColor} disabled:bg-gray-50 disabled:text-gray-400`}
            >
              <option value="">{selectedTehsil ? "Select City / Village" : "Select Tehsil First"}</option>
              {citiesList.map((ct) => (
                <option key={ct.name} value={ct.name}>
                  {ct.name}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={selectedCity}
              onChange={(e) => onChange({ cityName: e.target.value })}
              placeholder={selectedTehsil ? "Type city/village name" : "Select location steps above"}
              disabled={!selectedTehsil && !selectedState}
              className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none ${focusBorderColor} disabled:bg-gray-50`}
            />
          )}
        </div>
      </div>

      {/* Pincode & Full Address Fields */}
      {(showPincodeField || showAddressField) && (
        <div className={layout === "grid" ? "grid grid-cols-1 sm:grid-cols-3 gap-4" : "space-y-4"}>
          {showPincodeField && (
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Pincode
              </label>
              <input
                type="text"
                value={pincode}
                maxLength="6"
                onChange={(e) => onChange({ pincode: e.target.value.replace(/[^0-9]/g, "") })}
                placeholder="e.g. 211001"
                className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none ${focusBorderColor}`}
              />
            </div>
          )}

          {showAddressField && (
            <div className={showPincodeField ? "sm:col-span-2" : "w-full"}>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                Complete Business Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => onChange({ address: e.target.value })}
                placeholder="Shop No., Street Name, Landmark"
                className={`w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none ${focusBorderColor}`}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationSelector;
