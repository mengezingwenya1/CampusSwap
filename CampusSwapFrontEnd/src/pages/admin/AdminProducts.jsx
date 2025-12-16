import React, { useEffect, useState } from "react";
import { getAllProducts, updateProductStatus } from "../../api/productApi";
import "../../css/Admin.css";

const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";
const STATUS_OPTIONS = ["PENDING", "ACTIVE", "SOLD", "DELIVERED", "ARCHIVED"];

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState({});

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllProducts();
      setProducts(data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (productId, newStatus) => {
    setUpdating((s) => ({ ...s, [productId]: true }));
    try {
      await updateProductStatus(productId, newStatus);
      // Update local state
      setProducts((prev) =>
        prev.map((p) => (p.id === productId ? { ...p, status: newStatus } : p))
      );
    } catch (err) {
      console.error("Status update failed", err);
      setError(err.message || "Failed to update product status");
    } finally {
      setUpdating((s) => ({ ...s, [productId]: false }));
    }
  };

  const tryDelete = async (id) => {
    // attempt to call a conventional delete endpoint; backend may provide a different API
    try {
      const res = await fetch(`${BASE}/products/delete/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`${res.status} ${res.statusText} - ${txt}`);
      }
      // refresh list
      await load();
    } catch (err) {
      console.error("Delete failed", err);
      setError(err.message || "Delete failed (no delete endpoint?)");
    }
  };

  return (
    <div className="admin-products">
      <h2>Manage Products</h2>
      {loading ? <div>Loading...</div> : error ? <div className="error">{error}</div> : (
        <div className="admin-list">
          {products.map((p) => (
            <div className="admin-product" key={p.id}>
              <div className="admin-product-thumb"><img src={p.imageUrl ? (p.imageUrl.startsWith('http') ? p.imageUrl : `${BASE}${p.imageUrl}`) : '/vite.svg'} alt={p.name || p.title} /></div>
              <div className="admin-product-body">
                <div className="admin-product-title">{p.name ?? p.title}</div>
                <div className="admin-product-info">
                  <span className="product-category">{p.category || "No category"}</span>
                  <span className="product-price">R{(p.price || 0).toFixed(2)}</span>
                </div>
                <div className="admin-product-status">
                  <label>Status:</label>
                  <select
                    value={p.status || "PENDING"}
                    onChange={(e) => handleStatusChange(p.id, e.target.value)}
                    disabled={updating[p.id]}
                    className="status-select"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="admin-product-actions">
                  <button onClick={() => tryDelete(p.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
