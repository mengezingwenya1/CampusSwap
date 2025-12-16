import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { sendMessage } from "../api/messageApi";
import "../css/Messages.css";

export default function MessageForm({ onSent, receiverId: initialReceiverId, productId: initialProductId, replyTo }) {
  const { user } = useAuth();
  const [receiverId, setReceiverId] = useState(initialReceiverId || "");
  const [productId, setProductId] = useState(initialProductId || "");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Extract productId from replyTo message if it exists
    let pId = initialProductId || "";
    if (replyTo && replyTo.product?.id) {
      pId = replyTo.product.id;
    }
    
    setReceiverId(initialReceiverId || "");
    setProductId(pId || "");
  }, [initialReceiverId, initialProductId, replyTo]);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!user) return setError("You must be logged in to send messages");
    if (!receiverId) return setError("Enter receiver id");
    if (!productId) return setError("Product ID is missing. Make sure you're replying to a message with a product.");
    if (!content.trim()) return setError("Enter a message");

    try {
      setLoading(true);
      const senderId = user.id ?? user.userId;
      const recId = Number(receiverId);
      const prodId = Number(productId);
      
      console.log("Sending message:", { senderId, recId, prodId, content });
      
      await sendMessage(prodId, senderId, content, recId);
      setContent("");
      if (!initialReceiverId) setReceiverId(""); // clear only if new message
      if (onSent) onSent();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="message-form" onSubmit={submit}>
      <div className="form-row">
        <label>Receiver ID</label>
        <input
          value={receiverId}
          onChange={(e) => setReceiverId(e.target.value)}
          placeholder="Numeric user id"
          disabled={!!initialReceiverId} // cannot change when replying
        />
      </div>
      <div className="form-row">
        <label>Product ID</label>
        <input
          type="text"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          placeholder="Product ID"
          disabled={!!initialProductId || !!replyTo} // auto-filled when replying
        />
      </div>
      <div className="form-row">
        <label>Message</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          placeholder="Type your message..."
        />
      </div>
      {error && <div className="form-error">{error}</div>}
      <div className="form-actions">
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>
      </div>
    </form>
  );
}
