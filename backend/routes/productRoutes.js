const express = require('express');
const router = express.Router();
const { getProducts } = require('../controllers/productController.js'); // Import the controller function

// Define the route
router.get('/', getProducts); // Ensure `getProducts` is correctly imported and defined

module.exports = router;