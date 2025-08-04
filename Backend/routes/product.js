const express = require("express");
const router = express.Router();
const {
  getProductsByCategory,
  getAllProducts,
  getProductsBySearch,  // ✅ Add this import
} = require("../controller/product");

const authMiddleware = require("../middleware/auth");

// ✅ Get products by category ID
router.get("/category/:id", authMiddleware, getProductsByCategory);

// ✅ Get all products with pagination
router.get("/all", authMiddleware, getAllProducts);

// ✅ Simple search by product name
router.get("/search", authMiddleware, getProductsBySearch);  // 👈 NEW route

module.exports = router;
