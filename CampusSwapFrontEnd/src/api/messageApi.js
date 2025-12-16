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

export async function sendMessage(productId, senderId, content, receiverId) {
  console.log("Raw values:", { productId, senderId, content, receiverId });
  const url = `${BASE}/messages/send`;
  const payload = {
    productId: parseInt(productId, 10),
    senderId: parseInt(senderId, 10),
    receiverId: parseInt(receiverId, 10),
    content: content.trim(),
  };
  console.log("Final payload:", JSON.stringify(payload));
  
  const res = await fetch(url, {
    method: "POST",
    headers: { 
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(payload),
  });
  
  console.log("Response status:", res.status);
  const text = await res.text();
  console.log("Response text:", text);
  
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText} - ${text}`);
  }
  
  try {
    return JSON.parse(text);
  } catch (e) {
    return text;
  }
}


export function getInbox(userId) {
  return request(`/messages/inbox/${userId}`);
}

export function getSent(userId) {
  return request(`/messages/sent/${userId}`);
}
