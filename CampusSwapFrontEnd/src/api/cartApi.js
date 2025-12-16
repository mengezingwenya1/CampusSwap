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

export function addToCart(userId, productId, quantity = 1) {
  // controller expects POST /cart/add?userId=...&productId=...&quantity=...
  const params = new URLSearchParams({ userId: String(userId), productId: String(productId), quantity: String(quantity) });
  const url = `${BASE}/cart/add?${params.toString()}`;
  return jsonRequest(url, { method: "POST" });
}

export function getUserCart(userId) {
  return jsonRequest(`${BASE}/cart/user/${userId}`);
}

export function updateQuantity(cartId, quantity) {
  const url = `${BASE}/cart/update/${cartId}?quantity=${encodeURIComponent(String(quantity))}`;
  return jsonRequest(url, { method: "PUT" });
}

export function removeItem(cartId) {
  return jsonRequest(`${BASE}/cart/remove/${cartId}`, { method: "DELETE" });
}
