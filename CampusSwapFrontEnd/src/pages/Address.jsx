import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../css/Address.css";
import { createAddress, getAllAddresses, updateAddress } from "../api/addressApi";
import { validatePostalCode, validateAddressLine, validateCity } from "../utils/validation";
import { getErrorMessage } from "../utils/errorHandler";

const PROVINCES = [
  "Eastern Cape",
  "Free State",
  "Gauteng",
  "KwaZulu-Natal",
  "Limpopo",
  "Mpumalanga",
  "Northern Cape",
  "North West",
  "Western Cape",
];

const Address = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    street: "",
    city: "",
    province: "",
    postalCode: "",
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState(null);

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllAddresses();
      setAddresses(data || []);
      if (data && data.length > 0) {
        setSelectedAddressId(data[0].id);
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load addresses");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      street: "",
      city: "",
      province: "",
      postalCode: "",
    });
    setIsEditing(false);
    setEditingId(null);
    setFormError(null);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const startEdit = (address) => {
    setFormData({
      street: address.street || "",
      city: address.city || "",
      province: address.province || "",
      postalCode: address.postalCode || "",
    });
    setIsEditing(true);
    setEditingId(address.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);

    try {
      // Validate all fields
      if (!formData.street || !validateAddressLine(formData.street)) {
        setFormError("Please enter a valid street address (5-255 characters)");
        setFormLoading(false);
        return;
      }
      
      if (!formData.city || !validateCity(formData.city)) {
        setFormError("Please enter a valid city (2-50 characters)");
        setFormLoading(false);
        return;
      }
      
      if (!formData.province) {
        setFormError("Please select a province");
        setFormLoading(false);
        return;
      }
      
      if (!formData.postalCode || !validatePostalCode(formData.postalCode)) {
        setFormError("Please enter a valid postal code (4 digits)");
        setFormLoading(false);
        return;
      }

      let result;
      if (isEditing) {
        result = await updateAddress({
          id: editingId,
          ...formData,
        });
        setAddresses((prev) =>
          prev.map((addr) => (addr.id === editingId ? result : addr))
        );
      } else {
        result = await createAddress({
          street: formData.street,
          city: formData.city,
          province: formData.province,
          postalCode: formData.postalCode,
          user: {
            id: user.id ?? user.userId,
          },
        });
        setAddresses((prev) => [...prev, result]);
        setSelectedAddressId(result.id);
      }

      resetForm();
      setShowForm(false);
    } catch (err) {
      console.error(err);
      const userFriendlyError = getErrorMessage(err);
      setFormError(userFriendlyError);
    } finally {
      setFormLoading(false);
    }
  };

  const handleProceedToPayment = () => {
    if (!selectedAddressId) {
      alert("Please select or create an address");
      return;
    }
    navigate("/checkout", { state: { addressId: selectedAddressId } });
  };

  if (!user) return null;

  return (
    <div className="address-container">
      <h2>Delivery Address</h2>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div>Loading addresses...</div>
      ) : (
        <>
          {/* Address List */}
          {addresses.length > 0 && (
            <div className="address-list">
              <h3>Your Addresses</h3>
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className={`address-card ${
                    selectedAddressId === address.id ? "selected" : ""
                  }`}
                  onClick={() => setSelectedAddressId(address.id)}
                >
                  <div className="address-content">
                    <p>
                      <strong>
                        {address.street}, {address.city}
                      </strong>
                    </p>
                    <p>
                      {address.province} {address.postalCode}
                    </p>
                  </div>
                  <button
                    className="edit-address-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      startEdit(address);
                    }}
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add Address Form */}
          {showForm ? (
            <form onSubmit={handleSubmit} className="address-form">
              <h3>{isEditing ? "Edit Address" : "Add New Address"}</h3>
              {formError && <div className="error-message">{formError}</div>}

              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  value={formData.street}
                  onChange={(e) => handleInputChange("street", e.target.value)}
                  placeholder="Enter street address"
                  required
                />
              </div>

              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  placeholder="Enter city"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Province *</label>
                  <select
                    value={formData.province}
                    onChange={(e) => handleInputChange("province", e.target.value)}
                    required
                  >
                    <option value="">Select a province</option>
                    {PROVINCES.map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Postal Code *</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) => handleInputChange("postalCode", e.target.value)}
                    placeholder="Enter postal code"
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button type="submit" disabled={formLoading}>
                  {formLoading ? "Saving..." : isEditing ? "Update Address" : "Add Address"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button className="add-address-btn" onClick={() => setShowForm(true)}>
              + Add New Address
            </button>
          )}

          {/* Proceed to Payment */}
          {addresses.length > 0 && (
            <button
              className="proceed-payment-btn"
              onClick={handleProceedToPayment}
            >
              Proceed to Payment
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default Address;
