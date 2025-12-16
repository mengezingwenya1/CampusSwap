import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/Payment.css";
import { placeOrder } from "../api/orderApi";
import { readAddress } from "../api/addressApi";
import { useCart } from "../context/CartContext";
import { readProduct } from "../api/productApi";
import { getErrorMessage } from "../utils/errorHandler";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

const Payment = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, refresh } = useCart();

  const [address, setAddress] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const addressId = location.state?.addressId;
        if (!addressId) {
          setError("No address selected. Please go back and select an address.");
          return;
        }

        // Load address
        const addressData = await readAddress(addressId);
        setAddress(addressData);

        // Load cart items with product details
        const data = cartItems || [];
        const detailed = await Promise.all(
          (data || []).map(async (c) => {
            if (c.product) return c;
            const pid = c.productId ?? c.product?.id;
            if (!pid) return c;
            try {
              const prod = await readProduct(pid);
              return { ...c, product: prod };
            } catch (e) {
              return c;
            }
          })
        );
        setItems(detailed);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to load payment details");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user, cartItems, location.state?.addressId, navigate]);

  const calculateTotal = () => {
    return items
      .reduce((sum, item) => sum + ((item.product?.price || 0) * (item.quantity || 0)), 0)
      .toFixed(2);
  };

  const handleCardInputChange = (field, value) => {
    // Format card number with spaces every 4 digits
    if (field === "cardNumber") {
      value = value.replace(/\s/g, "").replace(/(\d{4})/g, "$1 ").trim();
    }
    // Format expiry date as MM/YY
    if (field === "expiryDate") {
      value = value.replace(/\D/g, "").slice(0, 4);
      if (value.length >= 2) {
        value = value.slice(0, 2) + "/" + value.slice(2);
      }
    }
    // Limit CVV to 3-4 digits
    if (field === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 4);
    }

    setCardData((prev) => ({ ...prev, [field]: value }));
  };

  const validateCardData = () => {
    if (!cardData.cardName || cardData.cardName.trim().length < 2) {
      setError("Please enter a valid cardholder name");
      return false;
    }
    
    if (!cardData.cardNumber || cardData.cardNumber.replace(/\s/g, "").length < 13) {
      setError("Please enter a card number");
      return false;
    }
    
    if (!cardData.expiryDate || cardData.expiryDate.length < 3) {
      setError("Please enter expiry date");
      return false;
    }
    
    if (!cardData.cvv || cardData.cvv.length < 2) {
      setError("Please enter CVV");
      return false;
    }
    
    return true;
  };

  const handlePayment = async () => {
    setError(null);

    if (paymentMethod === "card" && !validateCardData()) {
      return;
    }

    if (!user) return navigate("/login");

    setPaymentLoading(true);
    try {
      const id = user.id ?? user.userId;
      await placeOrder(id);

      // Clear cart after successful order
      try {
        await refresh();
      } catch (e) {
        console.error("Failed to refresh cart", e);
      }

      // Navigate to success page
      navigate("/orders", {
        state: { message: "Order placed successfully!" },
      });
    } catch (err) {
      console.error(err);
      const userFriendlyError = getErrorMessage(err);
      setError(userFriendlyError);
    } finally {
      setPaymentLoading(false);
    }
  };

  if (!user) return null;

  const total = calculateTotal();

  return (
    <div className="payment-container">
      <h2>Payment</h2>

      {loading ? (
        <div>Loading payment details...</div>
      ) : error ? (
        <div className="error-message">{error}</div>
      ) : (
        <div className="payment-grid">
          {/* Order Summary */}
          <div className="payment-left">
            <div className="order-summary">
              <h3>Order Summary</h3>

              {/* Delivery Address */}
              <div className="delivery-section">
                <h4>Delivery Address</h4>
                {address ? (
                  <div className="address-display">
                    <p>
                      <strong>{address.street}</strong>
                    </p>
                    <p>
                      {address.city}, {address.province} {address.postalCode}
                    </p>
                  </div>
                ) : (
                  <p>No address selected</p>
                )}
                <button
                  className="change-address-btn"
                  onClick={() => navigate("/address")}
                >
                  Change Address
                </button>
              </div>

              {/* Cart Items */}
              <div className="order-items">
                <h4>Items</h4>
                {items.length === 0 ? (
                  <p>Your cart is empty</p>
                ) : (
                  <>
                    {items.map((item) => (
                      <div key={item.id} className="order-item">
                        <div className="item-info">
                          <h5>{item.product?.name || `Product ${item.productId}`}</h5>
                          <p>Qty: {item.quantity}</p>
                        </div>
                        <div className="item-price">
                          R{((item.product?.price || 0) * (item.quantity || 0)).toFixed(2)}
                        </div>
                      </div>
                    ))}
                    <div className="order-total">
                      <strong>Total: R{total}</strong>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="payment-right">
            <div className="payment-form">
              <h3>Payment Method</h3>

              {error && <div className="error-message">{error}</div>}

              <div className="payment-methods">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Credit/Debit Card</span>
                </label>
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={paymentMethod === "bank"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>Bank Transfer</span>
                </label>
              </div>

              {paymentMethod === "card" && (
                <form className="card-form">
                  <div className="form-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={cardData.cardNumber}
                      onChange={(e) => handleCardInputChange("cardNumber", e.target.value)}
                      maxLength="19"
                    />
                  </div>

                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={cardData.cardName}
                      onChange={(e) => handleCardInputChange("cardName", e.target.value)}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardData.expiryDate}
                        onChange={(e) => handleCardInputChange("expiryDate", e.target.value)}
                        maxLength="5"
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={cardData.cvv}
                        onChange={(e) => handleCardInputChange("cvv", e.target.value)}
                        maxLength="4"
                      />
                    </div>
                  </div>
                </form>
              )}

              {paymentMethod === "bank" && (
                <div className="bank-transfer-info">
                  <p>Please transfer the amount to the following bank account:</p>
                  <div className="bank-details">
                    <p>
                      <strong>Bank:</strong> Example Bank
                    </p>
                    <p>
                      <strong>Account Number:</strong> 1234567890
                    </p>
                    <p>
                      <strong>Amount:</strong> R{total}
                    </p>
                    <p className="bank-note">
                      Please use your order ID as reference and confirm payment
                    </p>
                  </div>
                </div>
              )}

              <div className="payment-actions">
                <button
                  className="cancel-payment-btn"
                  onClick={() => navigate("/address")}
                >
                  Back to Address
                </button>
                <button
                  className="complete-payment-btn"
                  onClick={handlePayment}
                  disabled={paymentLoading || items.length === 0}
                >
                  {paymentLoading ? "Processing..." : `Complete Payment - R${total}`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;
