import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../css/Profile.css";
import { getProductsByUser, updateProduct } from "../api/productApi";
import { updateUser, readUser } from "../api/userApi";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

const Profile = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editFields, setEditFields] = useState({});
  const [saveLoading, setSaveLoading] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileFields, setProfileFields] = useState({});
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(null);

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      if (!user) return;
      setLoading(true);
      setError(null);
      try {
        const id = user.id ?? user.userId;
        const data = await getProductsByUser(id);
        if (!mounted) return;
        // normalize server domain if needed
        const normalized = (data || []).map((p) => ({
          id: p.id,
          name: p.name ?? p.title,
          description: p.description ?? p.desc,
          price: p.price,
          category: p.category,
          imageUrl: p.imageUrl ?? p.img,
        }));
        setProducts(normalized);
      } catch (err) {
        console.error(err);
        if (mounted) setError(err.message || "Failed to load listings");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [user]);

  if (!user) return null;

  const startEdit = (p) => {
    setEditingId(p.id);
    setEditFields({
      name: p.name,
      description: p.description,
      price: p.price,
      category: p.category,
      imageUrl: p.imageUrl,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditFields({});
  };

  const handleChange = (field, value) => {
    setEditFields((s) => ({ ...s, [field]: value }));
  };

  const startProfileEdit = () => {
    setProfileFields({
      id: user.id ?? user.userId,
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
    });
    setEditingProfile(true);
  };

  const cancelProfileEdit = () => {
    setEditingProfile(false);
    setProfileFields({});
    setProfileError(null);
  };

  const handleProfileChange = (field, value) => {
    setProfileFields((s) => ({ ...s, [field]: value }));
  };

  const saveProfileEdit = async () => {
    setProfileLoading(true);
    setProfileError(null);
    try {
      // Fetch current user data to preserve password
      const currentUser = await readUser(profileFields.id);
      
      const payload = {
        id: profileFields.id,
        firstName: profileFields.firstName,
        lastName: profileFields.lastName,
        email: profileFields.email,
        password: currentUser.password, // Preserve existing password
      };
      await updateUser(payload);
      
      // Fetch the updated user data from the server
      const updatedUser = await readUser(profileFields.id);
      
      // Update the auth context with the new user data
      login(updatedUser);
      
      setEditingProfile(false);
      setProfileFields({});
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      setProfileError(err.message || "Failed to update profile");
    } finally {
      setProfileLoading(false);
    }
  };

  const saveEdit = async (id) => {
    setSaveLoading(true);
    try {
      const payload = {
        id,
        name: editFields.name,
        description: editFields.description,
        price: Number(editFields.price) || 0,
        category: editFields.category,
        imageUrl: editFields.imageUrl,
      };
      const updated = await updateProduct(payload);
      // update local list
      setProducts((prev) => prev.map((it) => (it.id === id ? {
        id: updated.id ?? id,
        name: updated.name ?? payload.name,
        description: updated.description ?? payload.description,
        price: updated.price ?? payload.price,
        category: updated.category ?? payload.category,
        imageUrl: updated.imageUrl ?? payload.imageUrl,
      } : it)));
      setEditingId(null);
      setEditFields({});
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to update product");
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <div className="profile-pic-large"></div>
        <div className="profile-info">
          {editingProfile ? (
            <div className="profile-edit-form">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  value={profileFields.firstName || ""}
                  onChange={(e) => handleProfileChange("firstName", e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  value={profileFields.lastName || ""}
                  onChange={(e) => handleProfileChange("lastName", e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={profileFields.email || ""}
                  onChange={(e) => handleProfileChange("email", e.target.value)}
                />
              </div>
              {profileError && <div className="error">{profileError}</div>}
              <div className="profile-actions">
                <button onClick={saveProfileEdit} disabled={profileLoading} className="save-btn">
                  {profileLoading ? "Saving..." : "Save Changes"}
                </button>
                <button onClick={cancelProfileEdit} className="cancel-btn">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <h2>{user.firstName} {user.lastName}</h2>
              <p>Email: {user.email}</p>
              <div className="profile-buttons">
                <button className="edit-profile-btn" onClick={startProfileEdit}>Edit Profile</button>
                <button className="view-orders-btn" onClick={() => navigate("/orders")}>View My Orders</button>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="profile-section">
        <h3>My Listings</h3>
        {loading ? (
          <div>Loading your listings...</div>
        ) : error ? (
          <div className="error">{error}</div>
        ) : products.length === 0 ? (
          <div>You have no listings yet.</div>
        ) : (
          <div className="listing-grid">
            {products.map((p) => (
              <div key={p.id} className="listing-card">
                <img
                  src={p.imageUrl ? (p.imageUrl.toString().startsWith("http") ? p.imageUrl : `${API_BASE}${p.imageUrl}`) : "/vite.svg"}
                  alt={p.name}
                />
                {editingId === p.id ? (
                  <div className="edit-form">
                    <input value={editFields.name || ""} onChange={(e) => handleChange("name", e.target.value)} />
                    <textarea value={editFields.description || ""} onChange={(e) => handleChange("description", e.target.value)} />
                    <input value={editFields.price ?? ""} type="number" step="0.01" onChange={(e) => handleChange("price", e.target.value)} />
                    <input value={editFields.category || ""} onChange={(e) => handleChange("category", e.target.value)} />
                    <input value={editFields.imageUrl || ""} onChange={(e) => handleChange("imageUrl", e.target.value)} />
                    <div className="edit-actions">
                      <button onClick={() => saveEdit(p.id)} disabled={saveLoading}>{saveLoading ? "Saving..." : "Save"}</button>
                      <button onClick={cancelEdit}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h4>{p.name}</h4>
                    <p>{p.description}</p>
                    <div className="listing-meta">{p.category} • {Number.isFinite(Number(p.price)) ? Number(p.price).toLocaleString("en-ZA", { style: "currency", currency: "ZAR" }) : p.price}</div>
                    <div className="listing-actions"><button onClick={() => startEdit(p)}>Edit</button></div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
