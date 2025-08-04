const { Category } = require("../models/category");

exports.getAllCategoriesWithPagination = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const offset = (page - 1) * limit;

    const { count, rows: categories } = await Category.findAndCountAll({
      offset,
      limit,
      order: [["updatedAt", "DESC"]],
    });

    const totalPages = Math.ceil(count / limit);

    res.status(200).json({
      data: categories,
      meta: {
        totalItems: count,
        currentPage: page,
        totalPages,
        perPage: limit,
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching categories", error: error.message });
  }
};
