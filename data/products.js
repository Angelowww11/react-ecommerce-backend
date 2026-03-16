// ecommerce-backend/data/products.js
const products = [
  {
    id: 1,
    name: "Running Shoes",
    category: "Footwear", // Added for Task
    image: "https://via.placeholder.com/300x200",
    price: 1200,
    oldPrice: 1500,
    rating: 4,
    discount: 20,
  },
  {
    id: 2,
    name: "Backpack",
    category: "Accessories", // Added for Task
    image: "https://via.placeholder.com/300x200",
    price: 900,
    oldPrice: 1100,
    rating: 5,
    discount: 15,
  },
  {
    id: 3,
    name: "Smart Watch",
    category: "Electronics", // Added for Task
    image: "https://via.placeholder.com/300x200",
    price: 2500,
    oldPrice: 3000,
    rating: 3,
    discount: 10,
  }
];

module.exports = products;