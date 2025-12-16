import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getOrdersByUser } from "../api/orderApi";
import "../css/Orders.css";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      if (!user) return;
      setLoading(true);
      try {
        const data = await getOrdersByUser(user.id ?? user.userId);
        if (!mounted) return;
        setOrders(data || []);
      } catch (err) {
        console.error(err);
        if (mounted) setError(err.message || "Failed to load orders");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, [user]);

  const downloadReceipt = (order) => {
    // Generate receipt HTML content
    const receiptHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Receipt - Order #${order.id}</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f8fafc;
    }
    .receipt {
      background: white;
      padding: 40px;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      border-bottom: 2px solid #0369a1;
      padding-bottom: 20px;
    }
    .header h1 {
      margin: 0;
      color: #0369a1;
      font-size: 28px;
    }
    .header p {
      margin: 5px 0;
      color: #64748b;
    }
    .order-info {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 30px;
      padding: 20px;
      background-color: #f8fafc;
      border-radius: 6px;
    }
    .info-group {
      margin-bottom: 15px;
    }
    .info-label {
      font-weight: 700;
      color: #0f172a;
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .info-value {
      color: #475569;
      margin-top: 4px;
    }
    .items-section h3 {
      color: #0f172a;
      font-size: 18px;
      margin-top: 30px;
      margin-bottom: 15px;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 10px;
    }
    .item-row {
      display: grid;
      grid-template-columns: 3fr 1fr 1fr 1fr;
      gap: 10px;
      padding: 12px 0;
      border-bottom: 1px solid #e2e8f0;
      font-size: 14px;
    }
    .item-row.header {
      font-weight: 700;
      color: #0f172a;
      border-bottom: 2px solid #0369a1;
      background-color: #f8fafc;
    }
    .item-row:last-child {
      border-bottom: none;
    }
    .item-name {
      color: #0f172a;
    }
    .item-qty, .item-price, .item-subtotal {
      text-align: right;
      color: #475569;
    }
    .totals-section {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 2px solid #e2e8f0;
    }
    .total-row {
      display: grid;
      grid-template-columns: 3fr 1fr;
      gap: 10px;
      padding: 10px 0;
      font-size: 14px;
    }
    .total-row.final {
      font-size: 18px;
      font-weight: 700;
      color: #0369a1;
      border-top: 2px solid #0369a1;
      padding-top: 15px;
      margin-top: 15px;
    }
    .address-section {
      margin-top: 30px;
      padding: 20px;
      background-color: #f8fafc;
      border-radius: 6px;
    }
    .address-section h3 {
      margin-top: 0;
      color: #0f172a;
    }
    .address-content {
      color: #475569;
      line-height: 1.6;
    }
    .footer {
      text-align: center;
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid #e2e8f0;
      color: #64748b;
      font-size: 12px;
    }
    .status {
      display: inline-block;
      padding: 6px 12px;
      background-color: #dbeafe;
      color: #0284c7;
      border-radius: 4px;
      font-weight: 600;
      margin-top: 10px;
    }
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .receipt {
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="receipt">
    <div class="header">
      <div style="display: flex; align-items: center; justify-content: center; gap: 12px;">
        <img src="/CampusLogo.png" alt="CampusSwap Logo" style="height: 50px; width: auto;">
        <h1 style="margin: 0;">CampusSwap Receipt</h1>
      </div>
      <p>Order Confirmation</p>
    </div>

    <div class="order-info">
      <div>
        <div class="info-group">
          <div class="info-label">Order ID</div>
          <div class="info-value">#${order.id}</div>
        </div>
        <div class="info-group">
          <div class="info-label">Order Date</div>
          <div class="info-value">${new Date(order.orderDate).toLocaleString()}</div>
        </div>
      </div>
      <div>
        <div class="info-group">
          <div class="info-label">Customer Name</div>
          <div class="info-value">${user.firstName} ${user.lastName}</div>
        </div>
        <div class="info-group">
          <div class="info-label">Customer Email</div>
          <div class="info-value">${user.email}</div>
        </div>
      </div>
    </div>

    <div class="items-section">
      <h3>Order Items</h3>
      <div class="item-row header">
        <div>Product</div>
        <div>Qty</div>
        <div>Price</div>
        <div>Subtotal</div>
      </div>
      ${(order.items || []).map(item => `
        <div class="item-row">
          <div class="item-name">${item.product?.name || 'Product'}</div>
          <div class="item-qty">${item.quantity}</div>
          <div class="item-price">R${(item.price || 0).toFixed(2)}</div>
          <div class="item-subtotal">R${((item.price || 0) * (item.quantity || 0)).toFixed(2)}</div>
        </div>
      `).join('')}
    </div>

    <div class="totals-section">
      <div class="total-row final">
        <div>Total Amount</div>
        <div>R${(order.totalAmount || 0).toFixed(2)}</div>
      </div>
    </div>

    ${order.address ? `
      <div class="address-section">
        <h3>Delivery Address</h3>
        <div class="address-content">
          <p><strong>${order.address.street}</strong></p>
          <p>${order.address.city}, ${order.address.province} ${order.address.postalCode}</p>
        </div>
      </div>
    ` : ''}

    <div style="text-align: center; margin-top: 20px;">
      <div class="status">${order.status || 'Pending'}</div>
    </div>

    <div class="footer">
      <p>Thank you for your purchase at CampusSwap!</p>
      <p>This is an automatically generated receipt. Please keep it for your records.</p>
      <p style="margin-top: 10px;">Generated on ${new Date().toLocaleString()}</p>
    </div>
  </div>
</body>
</html>
    `;

    // Create blob and download
    const element = document.createElement('a');
    const file = new Blob([receiptHTML], { type: 'text/html' });
    element.href = URL.createObjectURL(file);
    element.download = `Receipt_Order_${order.id}_${new Date().getTime()}.html`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="orders-container">
      <h2>Your Orders</h2>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : orders.length === 0 ? (
        <div>You have no orders.</div>
      ) : (
        orders.map((o) => (
          <div key={o.id} className="order-card">
            <div className="order-header">
              <div>Order #{o.id} — {new Date(o.orderDate).toLocaleString()}</div>
              <button className="download-receipt-btn" onClick={() => downloadReceipt(o)}>
                📥 Download Receipt
              </button>
            </div>
            <div className="order-items">
              {(o.items || []).map((it) => (
                <div key={it.id} className="order-item">
                  <img src={it.product?.imageUrl ? (it.product.imageUrl.startsWith("http") ? it.product.imageUrl : `${API_BASE}${it.product.imageUrl}`) : "/vite.svg"} alt={it.product?.name} />
                  <div className="order-item-body">
                    <div className="order-item-title">{it.product?.name}</div>
                    <div className="order-item-meta">Qty: {it.quantity} • R{(it.price || 0).toFixed(2)}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="order-total">Total: R{(o.totalAmount || 0).toFixed(2)}</div>
          </div>
        ))
      )}
    </div>
  );
}
