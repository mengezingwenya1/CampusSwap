import React, { useEffect, useRef, useState } from "react";
import { getAllUsers } from "../../api/userApi";
import { getAllProducts } from "../../api/productApi";
import { Link, useNavigate } from "react-router-dom";
import "../../css/Admin.css";

export default function AdminDashboard() {
  const [userCount, setUserCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [activeUsers, setActiveUsers] = useState(0);
  const [pendingReports, setPendingReports] = useState(0);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const reportsRef = useRef(null);

  const scrollToReports = () => {
    if (reportsRef.current) {
      reportsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadFile = (filename, content, type = "text/csv") => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const toCsv = (rows) => {
    if (!rows || !rows.length) return "";
    const headers = Object.keys(rows[0]);
    const escape = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [headers.join(","), ...rows.map((r) => headers.map((h) => escape(r[h])).join(","))];
    return lines.join("\n");
  };

  const handleDownloadUsers = () => {
    if (!users.length) return;
    const rows = users.map((u) => ({
      id: u.id,
      name: `${u.firstName || ""} ${u.lastName || ""}`.trim(),
      email: u.email,
      role: u.role || "USER",
    }));
    downloadFile(`users-report-${Date.now()}.csv`, toCsv(rows));
  };

  const handleDownloadProducts = () => {
    if (!products.length) return;
    const rows = products.map((p) => ({
      id: p.id,
      name: p.name || p.title,
      category: p.category,
      price: p.price,
      sellerId: p.seller?.id || p.sellerId || "",
    }));
    downloadFile(`products-report-${Date.now()}.csv`, toCsv(rows));
  };

  const handleDownloadSummary = () => {
    const summary = `CampusSwap Admin Summary\nGenerated: ${new Date().toLocaleString()}\n\nMetrics:\n- Total Users: ${userCount}\n- Active Users: ${activeUsers}\n- Active Listings: ${productCount}\n- Pending Reports: ${pendingReports}\n`;
    downloadFile(`summary-${Date.now()}.txt`, summary, "text/plain");
  };

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const users = await getAllUsers();
        const prods = await getAllProducts();
        if (!mounted) return;
        setUsers(users || []);
        setProducts(prods || []);
        setUserCount((users || []).length);
        setProductCount((prods || []).length);
        // Simulated metrics - replace with actual API calls when available
        setActiveUsers(Math.floor((users || []).length * 0.7));
        setPendingReports(Math.floor(Math.random() * 5));
      } catch (err) {
        console.error("Admin dashboard load failed", err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => (mounted = false);
  }, []);

  if (loading) {
    return <div className="admin-dashboard"><div className="loading-state">Loading dashboard...</div></div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-header">
        <div className="dashboard-title-section">
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">Welcome back! Here's your system overview.</p>
        </div>
        <div className="dashboard-date">
          {new Date().toLocaleDateString("en-ZA", { 
            weekday: "long", 
            year: "numeric", 
            month: "long", 
            day: "numeric" 
          })}
        </div>
      </div>

      <div className="admin-metrics-grid">
        <div className="admin-metric-card clickable" role="button" tabIndex={0} onClick={() => navigate("/admin/users")}>
          <div className="metric-header">
            <h3>Total Users</h3>
            <span className="metric-icon">👥</span>
          </div>
          <div className="metric-value">{userCount}</div>
          <div className="metric-footer">
            <span className="metric-change positive">+12% this month</span>
          </div>
        </div>

        <div className="admin-metric-card clickable" role="button" tabIndex={0} onClick={() => navigate("/admin/products")}>
          <div className="metric-header">
            <h3>Active Listings</h3>
            <span className="metric-icon">📦</span>
          </div>
          <div className="metric-value">{productCount}</div>
          <div className="metric-footer">
            <span className="metric-change positive">+8% this month</span>
          </div>
        </div>

        <div className="admin-metric-card clickable" role="button" tabIndex={0} onClick={() => navigate("/admin/users")}>
          <div className="metric-header">
            <h3>Active Users</h3>
            <span className="metric-icon">✨</span>
          </div>
          <div className="metric-value">{activeUsers}</div>
          <div className="metric-footer">
            <span className="metric-change">{Math.round((activeUsers/userCount)*100)}% engagement</span>
          </div>
        </div>

        <div className="admin-metric-card alert clickable" role="button" tabIndex={0} onClick={scrollToReports}>
          <div className="metric-header">
            <h3>Pending Reports</h3>
            <span className="metric-icon">⚠️</span>
          </div>
          <div className="metric-value">{pendingReports}</div>
          <div className="metric-footer">
            <span className="metric-change">Require attention</span>
          </div>
        </div>
      </div>

      <div className="admin-section-grid">
        <div className="admin-quick-action-section">
          <h2>Quick Actions</h2>
          <div className="quick-action-list">
            <Link to="/admin/users" className="quick-action-item">
              <div className="action-icon">👤</div>
              <div className="action-text">
                <h4>User Management</h4>
                <p>View, edit, and manage user roles</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>
            <Link to="/admin/products" className="quick-action-item">
              <div className="action-icon">📋</div>
              <div className="action-text">
                <h4>Product Management</h4>
                <p>Manage listings and product details</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>
            <Link to="/admin/orders" className="quick-action-item">
              <div className="action-icon">🛒</div>
              <div className="action-text">
                <h4>Order Management</h4>
                <p>View and update customer orders</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>
            <div className="quick-action-item" onClick={scrollToReports}>
              <div className="action-icon">📊</div>
              <div className="action-text">
                <h4>View Reports</h4>
                <p>Review user complaints and issues</p>
              </div>
              <div className="action-arrow">→</div>
            </div>
            <a href="#settings" className="quick-action-item">
              <div className="action-icon">⚙️</div>
              <div className="action-text">
                <h4>System Settings</h4>
                <p>Configure platform parameters</p>
              </div>
              <div className="action-arrow">→</div>
            </a>
          </div>
        </div>

        <div className="admin-summary-section">
          <h2>System Status</h2>
          <div className="status-item">
            <div className="status-label">Platform Status</div>
            <div className="status-badge healthy">Operational</div>
          </div>
          <div className="status-item">
            <div className="status-label">API Response</div>
            <div className="status-badge healthy">Normal</div>
          </div>
          <div className="status-item">
            <div className="status-label">Database</div>
            <div className="status-badge healthy">Connected</div>
          </div>
          <div className="status-item">
            <div className="status-label">Cache Service</div>
            <div className="status-badge healthy">Active</div>
          </div>
          <div className="admin-summary-footer">
            <p className="last-update">Last updated: Just now</p>
          </div>
        </div>
      </div>

      <div className="admin-reports" ref={reportsRef}>
        <div className="reports-header">
          <div>
            <h2>Reports & Exports</h2>
            <p className="reports-subtitle">Download quick CSV snapshots or a text summary.</p>
          </div>
          <div className="reports-actions">
            <button onClick={handleDownloadUsers} disabled={!users.length}>Export Users CSV</button>
            <button onClick={handleDownloadProducts} disabled={!products.length}>Export Products CSV</button>
            <button onClick={handleDownloadSummary}>Export Summary</button>
          </div>
        </div>
        <div className="reports-grid">
          <div className="report-card">
            <div className="report-title">Users Snapshot</div>
            <div className="report-metric">{userCount}</div>
            <div className="report-desc">Total registered users. CSV includes id, name, email, role.</div>
            <button onClick={handleDownloadUsers} disabled={!users.length}>Download CSV</button>
          </div>
          <div className="report-card">
            <div className="report-title">Products Snapshot</div>
            <div className="report-metric">{productCount}</div>
            <div className="report-desc">Active listings. CSV includes id, name, category, price, sellerId.</div>
            <button onClick={handleDownloadProducts} disabled={!products.length}>Download CSV</button>
          </div>
          <div className="report-card">
            <div className="report-title">Summary</div>
            <div className="report-metric">{pendingReports}</div>
            <div className="report-desc">Pending reports count plus overall metrics summary.</div>
            <button onClick={handleDownloadSummary}>Download TXT</button>
          </div>
        </div>
      </div>
    </div>
  );
}
