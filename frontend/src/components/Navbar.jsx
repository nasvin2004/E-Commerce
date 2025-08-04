import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("Token");
    console.log("User logged out");
    navigate("/"); // Redirect to login
  };

  const handleSearchClick = () => {
    const trimmedQuery = searchQuery.trim();
    if (trimmedQuery) {
      navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow">
      <div className="d-flex align-items-center">
        <span
          className="navbar-brand fw-bold me-4"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/category")}
        >
          E-Commerce
        </span>
        <span
          className="nav-link text-light me-3"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/product/all")}
        >
          All Products
        </span>
      </div>

      <div className="ms-auto d-flex align-items-center">
        <input
          type="text"
          className="form-control me-2"
          placeholder="Search products..."
          style={{ width: "300px" }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSearchClick()}
        />
        <button
          className="btn btn-outline-light me-3"
          onClick={handleSearchClick}
          disabled={!searchQuery.trim()}
        >
          Search
        </button>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
