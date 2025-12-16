import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/Header.css";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { searchProducts } from "../api/productApi";

const Header = () => {
  const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const [searchInput, setSearchInput] = React.useState("");
    const [searchLoading, setSearchLoading] = React.useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    
    setSearchLoading(true);
    try {
      const results = await searchProducts(searchInput);
      // Navigate to browse page with results in state
      navigate("/browse", { state: { searchResults: results, searchQuery: searchInput } });
    } catch (err) {
      console.error("Search failed:", err);
      navigate("/browse");
    } finally {
      setSearchLoading(false);
      setSearchInput("");
    }
  };


  return (
    <header className="header">
      <div className="logo">CampusSwap</div>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/browse">Browse</Link>
        <Link to="/messages">Messages</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/signup">Sign Up</Link>}
        {user && (() => {
          const allowed = ["SUPER_ADMIN","MODERATOR"];
          const userRoles = [];
          if (user.role) userRoles.push(user.role);
          if (user.roles && Array.isArray(user.roles)) userRoles.push(...user.roles);
          return userRoles.some(r => allowed.includes(r)) ? <Link to="/admin">Admin</Link> : null;
        })()}
      </nav>
      <div className="right-section">
        <form className="search-bar" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Search" 
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit" className="search-icon" disabled={searchLoading}>
            {searchLoading ? "🔄" : "🔍"}
          </button>
        </form>
        <Link to="/post" className="post-btn">Post an Item</Link>
        <Link to="/cart" className="cart-link" title="View cart">
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </Link>
        
        {/* if user is logged in show signout and profile */}
        {user ? (
          <>
            <button className="post-btn" onClick={() => { logout(); navigate('/'); }}>Sign Out</button>
            <Link to="/profile" className="profile-link">
              <div className="profile-pic"></div>
            </Link>
          </>
        ) : (
          <Link to="/profile" className="profile-link">
            <div className="profile-pic"></div>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
