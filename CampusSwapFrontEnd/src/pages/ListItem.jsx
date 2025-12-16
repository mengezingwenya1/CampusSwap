import React, { useState } from "react";
import "../css/ListItem.css";
import { createProduct, uploadProductImage } from "../api/productApi";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ListItem = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // if user selected a file, upload it first
      let finalImageUrl = imageUrl?.trim() || null;
      if (imageFile) {
        const uploaded = await uploadProductImage(imageFile);
        // uploaded might be a plain text url or a JSON object containing the url
        if (typeof uploaded === "string") finalImageUrl = uploaded;
        else if (uploaded && uploaded.url) finalImageUrl = uploaded.url;
      }

      const payload = {
        name: name.trim(),
        description: description.trim(),
        price: parseFloat(price) || 0,
        category: category || "other",
        sellerId: user?.id ?? user?.userId ?? null,
        imageUrl: finalImageUrl,
      };

      await createProduct(payload);
      // on success, go to browse page
      navigate("/browse");
    } catch (err) {
      console.error("create product error", err);
      setError(err.message || "Failed to create product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="list-item-container">
      <h2>List an Item</h2>

      <form className="list-item-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Textbook for Biology 101"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select</option>
            <option value="textbooks">Textbooks</option>
            <option value="electronics">Electronics</option>
            <option value="furniture">Furniture</option>
            <option value="clothing">Clothing</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="price">Price</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div className="upload-section">
          <p className="upload-title">Upload Images</p>
          <p className="upload-subtitle">
            Drag and drop or click to upload images of your item
          </p>
          <button type="button" className="upload-btn">
            Upload Images
          </button>
          <div className="form-group">
            <label htmlFor="imageUrl">Image URL (optional)</label>
            <input
              id="imageUrl"
              type="text"
              placeholder="https://example.com/image.jpg"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="imageFile">Or upload an image</label>
            <input
              id="imageFile"
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files && e.target.files[0])}
            />
            {imageFile && <div className="small">Selected: {imageFile.name}</div>}
          </div>
        </div>

        {error && <div className="form-error">{error}</div>}

        <div className="form-actions">
          <button type="button" className="preview-btn">
            Preview
          </button>
          <button type="submit" className="publish-btn" disabled={loading}>
            {loading ? "Publishing..." : "Publish"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ListItem;
