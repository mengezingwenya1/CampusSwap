import React, { useEffect, useState } from "react";
import { getReviewsByProduct } from "../api/reviewApi";
import "../css/Reviews.css";

export default function ReviewList({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const data = await getReviewsByProduct(productId);
        if (!mounted) return;
        setReviews(data || []);
      } catch (err) {
        console.error(err);
        if (mounted) setError(err.message || "Failed to load reviews");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    if (productId) load();
    return () => (mounted = false);
  }, [productId]);

  if (!productId) return null;

  return (
    <div className="reviews-list">
      {loading ? (
        <div className="small">Loading reviews...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : reviews.length === 0 ? (
        <div className="small">No reviews yet.</div>
      ) : (
        reviews.map((r) => (
          <div className="review" key={r.id}>
            <div className="review-meta">
              <strong>{r.user?.firstName ?? "User"} {r.user?.lastName ?? ""}</strong>
              <span className="review-rating">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
            </div>
            <div className="review-comment">{r.comment}</div>
            <div className="review-date">{new Date(r.createdAt).toLocaleString()}</div>
          </div>
        ))
      )}
    </div>
  );
}
