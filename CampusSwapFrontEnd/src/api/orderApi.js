const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

async function jsonRequest(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText} - ${text}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("application/json")) return res.json();
  return null;
}

export function placeOrder(userId) {
  // POST /orders/place/{userId}
  return jsonRequest(`${BASE}/orders/place/${userId}`, { method: "POST" });
}

export function getOrdersByUser(userId) {
  return jsonRequest(`${BASE}/orders/user/${userId}`);
}

export function readOrder(id) {
  return jsonRequest(`${BASE}/orders/read/${id}`);
}

export function getAllOrders() {
  return jsonRequest(`${BASE}/orders/all`);
}

export function updateOrderStatus(orderId, status) {
  return jsonRequest(`${BASE}/orders/${orderId}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
}
