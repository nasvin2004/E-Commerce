const express = require('express');
const router = express.Router();
const { getAllCategoriesWithPagination } = require('../controller/category');
const authMiddleware = require('../middleware/auth');

router.get("/get", authMiddleware, getAllCategoriesWithPagination);

module.exports = router;
