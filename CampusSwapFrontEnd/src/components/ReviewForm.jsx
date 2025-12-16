import React, { useState } from "react";
import { createReview } from "../api/reviewApi";
import { useAuth } from "../context/AuthContext";
import "../css/Reviews.css";

export default function ReviewForm({ productId, onPosted }) {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please log in to post a review.");
    setError(null);
    setLoading(true);
    try {
      const payload = {
        rating: Number(rating),
        comment: comment.trim(),
        user: { id: user.id ?? user.userId },
        product: { id: productId },
      };
      await createReview(payload);
      setComment("");
      setRating(5);
      if (onPosted) onPosted();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to post review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="review-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Rating</label>
        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value={5}>5</option>
          <option value={4}>4</option>
          <option value={3}>3</option>
          <option value={2}>2</option>
          <option value={1}>1</option>
        </select>
      </div>
      <div className="form-row">
        <label>Comment</label>
        <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} />
      </div>
      {error && <div className="error">{error}</div>}
      <div className="form-actions">
        <button type="submit" disabled={loading}>{loading ? "Posting..." : "Post Review"}</button>
      </div>
    </form>
  );
}
