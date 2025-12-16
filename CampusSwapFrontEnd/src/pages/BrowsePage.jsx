import React, { useState, useEffect } from "react";
import "../css/BrowsePage.css";
import { getAllProducts } from "../api/productApi";
import ReviewList from "../components/ReviewList";
import ReviewForm from "../components/ReviewForm";
import { useCart } from "../context/CartContext";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

export default function BrowsePage() {
  const location = useLocation();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterCategory, setFilterCategory] = useState(location.state?.filterCategory || "");
  const [priceSort, setPriceSort] = useState(""); // "low" | "high"
  const [sortBy, setSortBy] = useState(""); // "newest" | "oldest"
  const [searchQuery, setSearchQuery] = useState(location.state?.searchQuery || "");
  const { user } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState({});
  const [showReviews, setShowReviews] = useState({});

  useEffect(() => {
    // adopt category filter passed from navigation (e.g., Home category tabs)
    if (location.state?.filterCategory) {
      setFilterCategory(location.state.filterCategory);
    }

    let mounted = true;
    setLoading(true);
    setError(null);

    // Use search results if available, otherwise fetch all products
    const loadProducts = async () => {
      try {
        let data;
        if (location.state?.searchResults) {
          data = location.state.searchResults;
        } else {
          data = await getAllProducts();
        }
        
        if (!mounted) return;
        const normalized = (data || []).map((p) => ({
          id: p.id ?? Math.random(),
          title: p.name ?? p.title,
          desc: p.description ?? p.desc,
          img: p.imageUrl ?? p.img ?? "/vite.svg",
          price: p.price,
          category: p.category,
          sellerId: p.seller?.id ?? p.sellerId ?? null,
        }));
        setItems(normalized);
      } catch (err) {
        console.error("Failed to load products", err);
        if (mounted) setError(err.message || "Failed to load products");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      mounted = false;
    };
  }, [location.state]);

  return (
    <div className="browse-container">
      <div className="browse-header">
        <h1>{searchQuery ? `Search Results for "${searchQuery}"` : "Marketplace"}</h1>
        <p>{searchQuery ? "Here's what we found" : "Find great deals on campus essentials"}</p>
      </div>

      <div className="browse-filters">
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="textbooks">Textbooks</option>
          <option value="electronics">Electronics</option>
          <option value="furniture">Furniture</option>
          <option value="clothing">Clothing</option>
          <option value="other">Other</option>
        </select>

        <select value={priceSort} onChange={(e) => setPriceSort(e.target.value)}>
          <option value="">Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="">Sort by</option>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>

      {loading ? (
        <div className="browse-loading">Loading products...</div>
      ) : error ? (
        <div className="browse-error">{error}</div>
      ) : (
        (() => {
          // apply category filter
          let displayed = items.slice();
          if (filterCategory) {
            displayed = displayed.filter((it) => {
              const cat = (it.category || "").toString().toLowerCase();
              return cat.includes(filterCategory.toLowerCase());
            });
          }

          // apply price sort
          if (priceSort === "low") {
            displayed.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
          } else if (priceSort === "high") {
            displayed.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
          }

          // apply sortBy fallback (use id as a proxy if available)
          if (!priceSort && sortBy) {
            if (sortBy === "newest") {
              displayed.sort((a, b) => (b.id || 0) - (a.id || 0));
            } else if (sortBy === "oldest") {
              displayed.sort((a, b) => (a.id || 0) - (b.id || 0));
            }
          }

          return (
            <>
              <div className="browse-meta">{displayed.length} items</div>
              <div className="browse-grid">
                {displayed.map((item) => (
                  <div key={item.id} className="browse-card">
                      <Link to={`/product/${item.id}`} className="card-link">
                        <img
                          src={
                            item.img
                              ? item.img.toString().startsWith("http")
                                ? item.img
                                : `${API_BASE}${item.img}`
                              : "/vite.svg"
                          }
                          alt={item.title}
                        />
                      </Link>
                      <div className="card-body">
                        <h3>
                          <Link to={`/product/${item.id}`} className="card-link-title">{item.title}</Link>
                        </h3>
                        <p>{item.desc}</p>
                      </div>
                      <div className="card-footer">
                        {item.price !== undefined && (
                          <div className="browse-price">
                            {Number.isFinite(Number(item.price))
                              ? Number(item.price).toLocaleString("en-ZA", { style: "currency", currency: "ZAR" })
                              : item.price}
                          </div>
                        )}
                        <div className="browse-actions">
                          <button
                            onClick={async () => {
                              if (!user) return navigate("/login");
                              try {
                                setAdding((s) => ({ ...s, [item.id]: true }));
                                await addItem(item.id, 1);
                              } catch (err) {
                                console.error("Add to cart failed", err);
                              } finally {
                                setAdding((s) => ({ ...s, [item.id]: false }));
                              }
                            }}
                            disabled={adding[item.id]}
                          >
                            {adding[item.id] ? "Adding..." : "Add to cart"}
                          </button>

                          <button
                            className="reviews-toggle"
                            onClick={() => setShowReviews((s) => ({ ...s, [item.id]: !s[item.id] }))}
                          >
                            {showReviews[item.id] ? "Hide Reviews" : "Show Reviews"}
                          </button>
                        </div>
                      </div>

                    {showReviews[item.id] && (
                      <div className="card-reviews">
                        <ReviewList productId={item.id} />
                        <ReviewForm productId={item.id} onPosted={() => {
                          // refresh reviews after posting
                          // by toggling the state to force ReviewList to reload
                          setShowReviews((s) => ({ ...s, [item.id]: false }));
                          setTimeout(() => setShowReviews((s) => ({ ...s, [item.id]: true })), 10);
                        }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          );
        })()
      )}

      <div className="browse-pagination">
        <button>{"<"}</button>
        <button className="active">1</button>
        <button>2</button>
        <button>3</button>
        <button>{">"}</button>
      </div>
    </div>
  );
}
