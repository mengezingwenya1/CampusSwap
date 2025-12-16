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

export function createReview(review) {
  return jsonRequest(`${BASE}/reviews/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });
}

export function readReview(id) {
  return jsonRequest(`${BASE}/reviews/${id}`);
}

export function updateReview(review) {
  return jsonRequest(`${BASE}/reviews/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });
}

export function getReviewsByUser(userId) {
  return jsonRequest(`${BASE}/reviews/user/${userId}`);
}

export function getReviewsByProduct(productId) {
  return jsonRequest(`${BASE}/reviews/product/${productId}`);
}
