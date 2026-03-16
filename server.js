// ecommerce-backend/server.js
const express = require("express");
const cors = require("cors");
const products = require("./data/products");

const app = express();

app.use(cors());
app.use(express.json());

// API Endpoint: Get All Products [cite: 207]
app.get("/api/products", (req, res) => {
  res.json(products);
});

// TASK SOLUTION: API Endpoint for Categories [cite: 353]
// This extracts unique categories from the product list
app.get("/api/categories", (req, res) => {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
});

app.listen(5000, () => {
  console.log("Backend server running at http://localhost:5000");
});