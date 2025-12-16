const BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

async function request(path, options = {}) {
  const url = `${BASE}${path}`;
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText} - ${text}`);
  }

  const ct = res.headers.get("content-type") || "";
  if (ct.includes("application/json")) return res.json();
  return null;
}

export function createProduct(product) {
  return request(`/products/create`, {
    method: "POST",
    body: JSON.stringify(product),
  });
}


export function readProduct(id) {
  return request(`/products/read/${id}`);
}

export function updateProduct(product) {
  return request(`/products/update`, {
    method: "PUT",
    body: JSON.stringify(product),
  });
}

export function getAllProducts() {
  return request(`/products/all`);
}

export function getProductsByUser(sellerId) {
  return request(`/products/user/${sellerId}`);
}

export function searchProducts(query) {
  return request(`/products/search?q=${encodeURIComponent(query)}`).catch(() => {
    // Fallback: if backend search endpoint doesn't exist, fetch all and filter client-side
    return getAllProducts().then(products => {
      const lowerQuery = query.toLowerCase();
      return (products || []).filter(p => 
        (p.name || p.title || "").toLowerCase().includes(lowerQuery) ||
        (p.description || p.desc || "").toLowerCase().includes(lowerQuery) ||
        (p.category || "").toLowerCase().includes(lowerQuery)
      );
    });
  });
}

export function updateProductStatus(productId, status) {
  return request(`/products/${productId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function uploadProductImage(file) {
  const url = `${BASE}/products/upload`;
  const fd = new FormData();
  fd.append("file", file);

  const res = await fetch(url, {
    method: "POST",
    body: fd,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText} - ${text}`);
  }

  // backend returns the image URL as plain text
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("application/json")) return res.json();
  return res.text();
}
