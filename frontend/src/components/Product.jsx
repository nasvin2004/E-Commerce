import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";

const Product = () => {
  const { id } = useParams(); 
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [meta, setMeta] = useState({});
  const [page, setPage] = useState(1);
  const limit = 6;

  useEffect(() => {
    const token = localStorage.getItem("Token");

    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/product/category/${id}?page=${page}&limit=${limit}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProducts(res.data.data);
        setMeta(res.data.meta);
        if (res.data.categoryName) {
          setCategoryName(res.data.categoryName);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, [id, page]);

  const handlePrev = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handleNext = () => {
    if (page < meta.totalPages) setPage((prev) => prev + 1);
  };

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h3 className="mb-4 text-center">
          Products in{" "}
          <span className="text-primary">
            {categoryName || "Selected Category"}
          </span>
        </h3>

        <div className="row">
          {products.map((product) => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div
                className="card h-100 shadow-sm border-0"
                style={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow = "0 0.5rem 1rem rgba(0, 0, 0, 0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 .125rem .25rem rgba(0,0,0,.075)";
                }}
              >
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5>{product.name}</h5>
                  <p>{product.description}</p>
                  <p>
                    <strong>Price:</strong> ₹{product.price}
                  </p>
                  <p>
                    <strong>Qty:</strong> {product.quantity}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <div className="text-center">
              <p>No products found in this category.</p>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {meta.totalPages > 1 && (
          <div className="d-flex justify-content-center mt-3 mb-5">
            <button
              className="btn btn-outline-primary me-2"
              onClick={handlePrev}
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
              Prev
            </button>
            <span className="align-self-center mx-2">
              Page {page} of {meta.totalPages}
            </span>
            <button
              className="btn btn-outline-primary ms-2"
              onClick={handleNext}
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

export default Product;
