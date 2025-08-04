const { Product } = require("../models/product");
const { Op } = require("sequelize");
const { Client } = require("@elastic/elasticsearch");

const client = new Client({
  node: "http://localhost:9200",
  auth: {
    username: "elastic",
    password: "0K+KuhgxVLf9Cwbq=pbP"
  },
  ssl: {
    rejectUnauthorized: false
  }
});



exports.indexAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();

    if (!products.length) {
      return res.status(404).json({ message: "No products found in database." });
    }

    // Bulk format
    const body = products.flatMap(product => [
      { index: { _index: "products", _id: product.id } },
      {
        name: product.name,
        description: product.description,
        price: product.price,
        quantity: product.quantity,
        image: product.image,
        categoryId: product.categoryId,
      }
    ]);

    const { body: bulkResponse } = await client.bulk({ refresh: true, body });

    if (bulkResponse.errors) {
      const erroredDocuments = [];
      bulkResponse.items.forEach((action, i) => {
        const operation = Object.keys(action)[0];
        if (action[operation].error) {
          erroredDocuments.push({
            status: action[operation].status,
            error: action[operation].error,
            operation: body[i * 2],
            document: body[i * 2 + 1],
          });
        }
      });

      return res.status(500).json({ message: "Some documents failed to index", errors: erroredDocuments });
    }

    res.status(200).json({ message: "All products indexed successfully", totalIndexed: products.length });

  } catch (error) {
    res.status(500).json({
      message: "Failed to index products",
      error: error.message
    });
  }
};




exports.searchProducts = async (req, res) => {
  const queryText = req.query.query;

  if (!queryText) {
    return res.status(400).json({ message: "Query cannot be empty" });
  }

  try {
    // Step 1: Try MySQL LIKE search on name field
    const mysqlResults = await Product.findAll({
      where: {
        name: {
          [Op.like]: `%${queryText}%`
        }
      },
      order: [["updatedAt", "DESC"]],
    });

    if (mysqlResults.length > 0) {
      return res.status(200).json({
        message: "Search successful (MySQL)",
        count: mysqlResults.length,
        source: "MySQL",
        results: mysqlResults
      });
    }

    // Step 2: If no MySQL results, fallback to Elasticsearch multi-match search
    const { body: esBody } = await client.search({
      index: "products",
      body: {
        query: {
          multi_match: {
            query: queryText,
            type: "best_fields",
            fields: [
              "name^3",         // boost name
              "description^2"   // include description
            ],
            operator: "and",
            fuzziness: "AUTO"
          }
        }
      }
    });

    const esResults = esBody.hits.hits.map(hit => hit._source);

    return res.status(200).json({
      message: "Search successful (Elasticsearch fallback)",
      count: esResults.length,
      source: "Elasticsearch",
      results: esResults
    });

  } catch (error) {
    return res.status(500).json({
      message: "Search failed",
      error: error.message
    });
  }
};


