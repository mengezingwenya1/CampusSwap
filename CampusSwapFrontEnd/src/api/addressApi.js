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

export function createAddress(address) {
  return request(`/address/create`, {
    method: "POST",
    body: JSON.stringify(address),
  });
}

export function readAddress(id) {
  return request(`/address/read/${id}`);
}

export function updateAddress(address) {
  return request(`/address/update`, {
    method: "POST",
    body: JSON.stringify(address),
  });
}

export function getAllAddresses() {
  return request(`/address/all`);
}
