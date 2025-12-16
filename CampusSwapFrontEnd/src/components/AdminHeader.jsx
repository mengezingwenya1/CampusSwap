import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../css/AdminHeader.css";

const AdminHeader = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="admin-header">
      <div className="admin-header-container">
        <div className="admin-logo">
          <h1>Admin Dashboard</h1>
        </div>

        <nav className="admin-nav">
          <button
            className="admin-nav-link"
            onClick={() => navigate("/admin")}
          >
            Dashboard
          </button>
          <button
            className="admin-nav-link"
            onClick={() => navigate("/admin/users")}
          >
            Users
          </button>
          <button
            className="admin-nav-link"
            onClick={() => navigate("/admin/products")}
          >
            Products
          </button>
        </nav>

        <div className="admin-user-menu">
          <span className="admin-user-name">{user?.firstName} {user?.lastName}</span>
          <button className="admin-logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
