/* eslint-disable react/prop-types */
import { useState } from "react";

export default function Filters({ onFilter }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [sort, setSort] = useState("");

  const applyFilters = () => {
    onFilter({
      search,
      category,
      size,
      sort,
    });
  };

  return (
    <div
      style={{
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        marginBottom: "15px",
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
      }}
    >
      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          flex: "1",
        }}
      />

      {/* Category filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "8px" }}
      >
        <option value="">All Categories</option>
        <option value="T-Shirt">T-Shirts</option>
        <option value="Hoodie">Hoodies</option>
        <option value="Jeans">Jeans</option>
        <option value="Dress">Dresses</option>
      </select>

      {/* Size filter */}
      <select
        value={size}
        onChange={(e) => setSize(e.target.value)}
        style={{ padding: "8px" }}
      >
        <option value="">Any Size</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
      </select>

      {/* Sorting */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        style={{ padding: "8px" }}
      >
        <option value="">Sort</option>
        <option value="low">Price Low to High</option>
        <option value="high">Price High to Low</option>
      </select>

      {/* Apply Button */}
      <button
        onClick={applyFilters}
        style={{
          padding: "8px 14px",
          cursor: "pointer",
          backgroundColor: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Apply
      </button>
    </div>
  );
}
