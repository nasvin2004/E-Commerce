import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

const AllProduct = () => {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({});
  const [page, setPage] = useState(1);
  const limit = 6;

  useEffect(() => {
    const token = localStorage.getItem("Token");

    const fetchAllProducts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/product/all?page=${page}&limit=${limit}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProducts(res.data.data);
        setMeta(res.data.meta);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchAllProducts();
  }, [page]);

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
        <h3 className="text-center mb-4">All Products</h3>

        <div className="row">
          {products.map((product) => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div
                className="card shadow h-100 border-0"
                style={{
                  transition: "transform 0.3s",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">{product.description}</p>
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
              <p>No products available.</p>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {meta.totalPages > 1 && (
          <div className="d-flex justify-content-center mt-4 mb-5">
            <button
              className="btn btn-outline-primary me-2"
              onClick={handlePrev}
              disabled={page === 1}
            >
              Prev
            </button>
            <span className="pt-2">
              Page {meta.currentPage} of {meta.totalPages}
            </span>
            <button
              className="btn btn-outline-primary ms-2"
              onClick={handleNext}
              disabled={page === meta.totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default AllProduct;
