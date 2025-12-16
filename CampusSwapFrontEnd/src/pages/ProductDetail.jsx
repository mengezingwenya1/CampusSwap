import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { readProduct } from "../api/productApi";
import { sendMessage } from "../api/messageApi";
import ReviewList from "../components/ReviewList";
import ReviewForm from "../components/ReviewForm";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "../css/BrowsePage.css";


export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);
  const [messagingModal, setMessagingModal] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [messageSending, setMessageSending] = useState(false);
  const [messageError, setMessageError] = useState(null);
  const { addItem } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    readProduct(id)
      .then((p) => {
        if (!mounted) return;
        const sellerId = p?.seller?.id
          ?? p?.seller?.userId
          ?? p?.sellerId
          ?? p?.seller?.sellerId
          ?? p?.seller?.user?.id
          ?? null;

        const normalized = {
          id: p.id ?? id,
          title: p.name ?? p.title,
          desc: p.description ?? p.desc,
          img: p.imageUrl ?? p.img ?? "/vite.svg",
          price: p.price,
          category: p.category,
          sellerId,
        };
        setProduct(normalized);
      })
      .catch((err) => {
        console.error("Failed to load product", err);
        if (mounted) setError(err.message || "Failed to load product");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) return <div className="browse-loading">Loading product...</div>;
  if (error) return <div className="browse-error">{error}</div>;
  if (!product) return <div className="browse-error">Product not found</div>;

  const handleMessageSeller = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (!messageText.trim()) {
      setMessageError("Message cannot be empty");
      return;
    }
    try {
      setMessageSending(true);
      setMessageError(null);
      const senderId = user?.id ?? user?.userId;
      if (!senderId) {
        setMessageError("Could not determine your user ID. Please log in again.");
        return;
      }
       if (!product.sellerId) {
         setMessageError("Could not determine seller ID. Please try again.");
         return;
       }
       console.log("Attempting to send message with:", {
         productId: product.id,
         senderId: senderId,
         receiverId: product.sellerId,
         content: messageText,
       });
       await sendMessage(product.id, senderId, messageText, product.sellerId);
      setMessageText("");
      setMessagingModal(false);
      alert("Message sent to seller!");
    } catch (err) {
      console.error("Failed to send message", err);
      setMessageError(err.message || "Failed to send message");
    } finally {
      setMessageSending(false);
    }
  };

  return (
    <div className="product-detail">
      <div className="detail-card">
        <img
          src={product.img && product.img.toString().startsWith("http") ? product.img : `${(import.meta.env.VITE_API_BASE || "http://localhost:8080")}${product.img}`}
          alt={product.title}
        />
        <div className="detail-info">
          <h2>{product.title}</h2>
          <p>{product.desc}</p>
          {product.price !== undefined && (
            <div className="browse-price">
              {Number.isFinite(Number(product.price))
                ? Number(product.price).toLocaleString("en-ZA", { style: "currency", currency: "ZAR" })
                : product.price}
            </div>
          )}

          <div className="detail-actions">
            <button
              onClick={async () => {
                if (!user) return navigate("/login");
                try {
                  setAdding(true);
                  await addItem(product.id, 1);
                } catch (err) {
                  console.error("Add to cart failed", err);
                } finally {
                  setAdding(false);
                }
              }}
              disabled={adding}
            >
              {adding ? "Adding..." : "Add to cart"}
            </button>
            <button
              onClick={() => {
                if (!user) navigate("/login");
                else setMessagingModal(true);
              }}
              className="message-seller-btn"
            >
              Message Seller
            </button>
          </div>
        </div>
      </div>

      {messagingModal && (
        <div className="modal-overlay" onClick={() => setMessagingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Message Seller</h3>
            {messageError && <div className="modal-error">{messageError}</div>}
            <textarea
              placeholder="Ask the seller a question or clarify details..."
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              rows={4}
            />
            <div className="modal-actions">
              <button onClick={() => setMessagingModal(false)} className="modal-cancel">
                Cancel
              </button>
              <button
                onClick={handleMessageSeller}
                disabled={messageSending}
                className="modal-send"
              >
                {messageSending ? "Sending..." : "Send Message"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="product-reviews">
        <h3>Reviews</h3>
        <ReviewList productId={product.id} />
        <ReviewForm productId={product.id} onPosted={() => { /* noop: ReviewList should refresh on its own */ }} />
      </div>
    </div>
  );
}
