import React from "react";
import { useNavigate } from "react-router-dom";
import "../css/CategoryTabs.css";

const categories = ["Textbooks", "Electronics", "Furniture", "Clothing", "Misc"];

const CategoryTabs = () => {
  const navigate = useNavigate();

  const handleClick = (cat) => {
    navigate("/browse", {
      state: { filterCategory: cat },
    });
  };

  return (
    <div className="category-tabs">
      {categories.map((cat) => (
        <button key={cat} className="category-btn" onClick={() => handleClick(cat)}>
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
