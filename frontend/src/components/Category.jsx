import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({});
  const [page, setPage] = useState(1);
  const limit = 6;
  const navigate = useNavigate();

  const fetchCategories = async (page) => {
    try {
      const token = localStorage.getItem("Token");
      const res = await axios.get(
        `http://localhost:3000/category/get?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setCategories(res.data.data);
      setMeta(res.data.meta);
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchCategories(page);
  }, [page]);

  const handleCategoryClick = (id) => {
    navigate(`/product/category/${id}`);
  };

  return (
    <>
      <Navbar />
      <div className="container my-4">
        <h3 className="text-center mb-4">Categories</h3>
        <div className="row">
          {categories.map((cat) => (
            <div className="col-md-4 mb-4" key={cat.id}>
              <div
                className="card h-100 shadow-sm border-0"
                style={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "pointer",
                }}
                onClick={() => handleCategoryClick(cat.id)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 .125rem .25rem rgba(0,0,0,.075)";
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{cat.name}</h5>
                  <p className="card-text">{cat.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {meta.totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4">
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              style={{ transition: "all 0.2s" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#0d6efd";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#0d6efd";
              }}
            >
              Previous
            </button>
            <span className="px-3 pt-2">
              Page {meta.currentPage} of {meta.totalPages}
            </span>
            <button
              className="btn btn-outline-primary ms-2"
              onClick={() => setPage((prev) => prev + 1)}
              disabled={page === meta.totalPages}
              style={{ transition: "all 0.2s" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#0d6efd";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#0d6efd";
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Category;
