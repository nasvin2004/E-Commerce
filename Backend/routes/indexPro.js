const express = require("express");
const router = express.Router();
const { indexAllProducts, searchProducts } = require("../controller/indexPro");

router.post("/indexPro", indexAllProducts); 
router.get("/search", searchProducts);     

module.exports = router;
