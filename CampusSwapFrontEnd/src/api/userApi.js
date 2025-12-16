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

export function createUser(user) {
  return request(`/user/create`, {
    method: "POST",
    body: JSON.stringify(user),
  });
}

export function loginUser(credentials) {
  return request(`/user/login`, {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export function readUser(id) {
  return request(`/user/read/${id}`);
}

export function updateUser(user) {
  return request(`/user/update`, {
    method: "PUT",
    body: JSON.stringify(user),
  });
}

export function getAllUsers() {
  return request(`/user/all`);
}
