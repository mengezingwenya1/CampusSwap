import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../api/orderApi";
import { readProduct } from "../api/productApi";
import { useCart } from "../context/CartContext";
import "../css/Cart.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

export default function Cart() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { cartItems, loading: cartLoading, refresh, updateItemQuantity, removeItem } = useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) return navigate("/login");
    let mounted = true;
    async function hydrate() {
      setLoading(true);
      try {
        const data = cartItems || [];
        const detailed = await Promise.all((data || []).map(async (c) => {
          if (c.product) return c;
          const pid = c.productId ?? c.product?.id;
          if (!pid) return c;
          try {
            const prod = await readProduct(pid);
            return { ...c, product: prod };
          } catch (e) {
            return c;
          }
        }));
        if (!mounted) return;
        setItems(detailed);
      } catch (err) {
        console.error(err);
        if (mounted) setError(err.message || "Failed to load cart");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    hydrate();
    return () => (mounted = false);
  }, [user, cartItems, navigate]);

  const onUpdate = async (cartId, quantity) => {
    try {
      await updateItemQuantity(cartId, quantity);
      setItems((prev) => prev.map((it) => (it.id === cartId ? { ...it, quantity } : it)));
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to update quantity");
    }
  };

  const onRemove = async (cartId) => {
    try {
      await removeItem(cartId);
      setItems((prev) => prev.filter((it) => it.id !== cartId));
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to remove item");
    }
  };

  const handleCheckout = () => {
    if (!user) return navigate("/login");
    navigate("/address");
  };

  const doPlaceOrder = async () => {
    if (!user) return navigate("/login");
    try {
      setLoading(true);
      const id = user.id ?? user.userId;
      await placeOrder(id);
      // navigate to orders list
      navigate("/orders");
      // refresh cart context after placing order
      try { await refresh(); } catch (e) { /* ignore */ }
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : items.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <div className="cart-list">
          {items.map((c) => (
            <div key={c.id} className="cart-item">
              {/* Try to render product details if present, else show productId */}
              <div className="cart-thumb">
                <img
                  src={
                    c.product?.imageUrl
                      ? c.product.imageUrl.toString().startsWith("http")
                        ? c.product.imageUrl
                        : `${API_BASE}${c.product.imageUrl}`
                      : c.product?.img
                      ? c.product.img
                      : "/vite.svg"
                  }
                  alt={c.product?.name ?? `product-${c.productId}`}
                />
              </div>
              <div className="cart-body">
                <h4>{c.product?.name ?? `Product ${c.productId}`}</h4>
                <div className="cart-meta">Price: {c.product?.price ?? "-"}</div>
                <div className="cart-qty">
                  <label>Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={c.quantity}
                    onChange={(e) => onUpdate(c.id, Number(e.target.value))}
                  />
                </div>
                <div className="cart-actions">
                  <button onClick={() => onRemove(c.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Order summary & action */}
      {items.length > 0 && (
        <div className="cart-summary">
          <div className="cart-total">
            Total: R{
              items
                .reduce((s, c) => s + ((c.product?.price || 0) * (c.quantity || 0)), 0)
                .toFixed(2)
            }
          </div>
          <div className="cart-order-actions">
            <button className="place-order-btn" onClick={handleCheckout} disabled={loading}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
