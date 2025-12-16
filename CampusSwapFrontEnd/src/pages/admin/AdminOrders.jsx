import React, { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../../api/orderApi";
import "../../css/Admin.css";

const STATUS_OPTIONS = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState({});

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllOrders();
      setOrders(data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating((s) => ({ ...s, [orderId]: true }));
    try {
      await updateOrderStatus(orderId, newStatus);
      // Update local state
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      console.error("Status update failed", err);
      setError(err.message || "Failed to update order status");
    } finally {
      setUpdating((s) => ({ ...s, [orderId]: false }));
    }
  };

  return (
    <div className="admin-orders">
      <h2>Manage Orders</h2>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <div className="admin-orders-list">
          {orders.length === 0 ? (
            <div className="no-orders">No orders found</div>
          ) : (
            orders.map((order) => (
              <div className="admin-order-card" key={order.id}>
                <div className="order-header">
                  <div className="order-id">Order #{order.id}</div>
                  <div className="order-date">
                    {order.orderDate ? new Date(order.orderDate).toLocaleString() : "N/A"}
                  </div>
                </div>

                <div className="order-details">
                  <div className="detail-group">
                    <label>Customer</label>
                    <div className="detail-value">
                      {order.user?.firstName} {order.user?.lastName}
                    </div>
                    <div className="detail-value small">{order.user?.email}</div>
                  </div>

                  <div className="detail-group">
                    <label>Items</label>
                    <div className="items-list">
                      {(order.items || []).map((item, idx) => (
                        <div key={idx} className="item-line">
                          <span>{item.product?.name || "Product"}</span>
                          <span>x{item.quantity}</span>
                          <span>R{(item.price || 0).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="detail-group">
                    <label>Total</label>
                    <div className="detail-value amount">
                      R{(order.totalAmount || 0).toFixed(2)}
                    </div>
                  </div>

                  <div className="detail-group">
                    <label>Delivery Address</label>
                    <div className="detail-value">
                      {order.address?.street}
                    </div>
                    <div className="detail-value small">
                      {order.address?.city}, {order.address?.province} {order.address?.postalCode}
                    </div>
                  </div>
                </div>

                <div className="order-status-section">
                  <label>Order Status</label>
                  <select
                    value={order.status || "PENDING"}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    disabled={updating[order.id]}
                    className="status-select"
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
