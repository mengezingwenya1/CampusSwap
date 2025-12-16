import React, { useEffect, useState, useCallback } from "react";
import CategoryTabs from "../components/CategoryTabs";
import "../css/Home.css";
import { useAuth } from "../context/AuthContext";
import { getProductsByUser } from "../api/productApi";

const Home = () => {
  const { user } = useAuth();
  const [myItems, setMyItems] = useState([]);
  const [loadingMine, setLoadingMine] = useState(false);
  const [errorMine, setErrorMine] = useState(null);
  
  
  const [refreshTrigger, setRefreshTrigger] = useState(0); 
 
  const triggerRefresh = useCallback(() => {
    setRefreshTrigger(prev => prev + 1);
  }, []);


  useEffect(() => {
    let mounted = true;
    async function loadMine() {
      if (!user) return;
      setLoadingMine(true);
      setErrorMine(null);
      try {
        const id = user.id ?? user.userId;
        const data = await getProductsByUser(id);
        if (!mounted) return;
        
        const normalized = (data || []).map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          price: p.price,
          category: p.category,
          imageUrl: p.imageUrl,
        }));
        setMyItems(normalized);
      } catch (err) {
        console.error(err);
        if (mounted) setErrorMine(err.message || "Failed to load your listings");
      } finally {
        if (mounted) setLoadingMine(false);
      }
    }

    loadMine();
    return () => (mounted = false);
    // 2. UPDATED DEPENDENCY ARRAY: The effect re-runs when user or refreshTrigger changes
  }, [user, refreshTrigger]); 


  const handlePostItemClick = () => {
    console.log("Navigating to product upload form...");
  };
  

  return (
    <div className="home-container">
      <CategoryTabs />

      <div className="action-buttons">
        <button className="post-item-btn" onClick={handlePostItemClick}>
          Post an Item
        </button>
        <button className="browse-listings-btn">Browse Listings</button>
      </div>

      {user && (
        <section className="home-section my-listings">
          <h3>My Listings </h3>
          {loadingMine ? (
            <div>Loading your listings...</div>
          ) : errorMine ? (
            <div className="error">{errorMine}</div>
          ) : myItems.length === 0 ? (
            <div>You haven't listed any items yet.</div>
          ) : (
            <div className="home-grid">
              {myItems.map((it) => (
                <div key={it.id} className="home-card">
                  <img src={it.imageUrl ? (it.imageUrl.startsWith("http") ? it.imageUrl : `${(import.meta.env.VITE_API_BASE || "http://localhost:8080")}${it.imageUrl}`) : "/vite.svg"} alt={it.name} />
                  <h4>{it.name}</h4>
                  <p>{it.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default Home;