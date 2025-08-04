const { Op } = require("sequelize");
const { Product } = require("../models/product");
const { Category } = require("../models/category");


exports.getProductsByCategory = async (req, res) => {
  const { id: categoryId } = req.params;
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const offset = (page - 1) * limit;

  try {
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    const { count, rows: products } = await Product.findAndCountAll({
      where: { categoryId },
      offset,
      limit,
      order: [["updatedAt", "DESC"]],
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      data: products,
      meta: {
        totalItems: count,
        currentPage: page,
        totalPages,
        perPage: limit,
      },
      categoryName: category.name,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching products for the given category",
      error: error.message,
    });
  }
};


exports.getAllProducts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const offset = (page - 1) * limit;

  try {
    const { count, rows: products } = await Product.findAndCountAll({
      offset,
      limit,
      order: [["updatedAt", "DESC"]],
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      data: products,
      meta: {
        totalItems: count,
        currentPage: page,
        totalPages,
        perPage: limit,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching all products",
      error: error.message,
    });
  }
};


exports.getProductsBySearch = async (req, res) => {
  const query = req.query.q;
  if (!query) {
    return res.status(400).json({ message: "Query parameter 'q' is required" });
  }

  try {
    const products = await Product.findAll({
      where: {
        name: {
          [Op.like]: `%${query}%`  // ✅ Correct operator for MySQL
        }
      },
      order: [["updatedAt", "DESC"]],
    });

    res.status(200).json({
      data: products,
      count: products.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error searching products",
      error: error.message,
    });
  }
};
