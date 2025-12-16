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

/**
 * Create or get existing conversation for a product
 * @param {number} productId - Product ID
 * @param {number} buyerId - Buyer/Current user ID
 * @returns {Promise} Conversation object with { id, product, seller, buyer, messages }
 */
export function createOrGetConversation(productId, buyerId) {
  return request("/conversations/create", {
    method: "POST",
    body: JSON.stringify({ productId, buyerId }),
  });
}

/**
 * Get all conversations for a user (as buyer or seller)
 * @param {number} userId - User ID
 * @returns {Promise} Array of conversation objects
 */
export function getUserConversations(userId) {
  return request(`/conversations/user/${userId}`);
}

/**
 * Get a specific conversation with all messages
 * @param {number} conversationId - Conversation ID
 * @returns {Promise} Conversation object with full message history
 */
export function getConversation(conversationId) {
  return request(`/conversations/${conversationId}`);
}

/**
 * Send a message in a conversation
 * @param {number} conversationId - Conversation ID
 * @param {string} content - Message content
 * @returns {Promise} Message object
 */
export function sendMessageToConversation(conversationId, content) {
  return request(`/conversations/${conversationId}/messages`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}

/**
 * Get all messages in a conversation
 * @param {number} conversationId - Conversation ID
 * @returns {Promise} Array of message objects
 */
export function getConversationMessages(conversationId) {
  return request(`/conversations/${conversationId}/messages`);
}
