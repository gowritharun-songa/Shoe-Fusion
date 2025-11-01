const Product = require('../models/Product');

// Controller function to get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find(); // Fetch all products from the database
    res.status(200).json(products); // Send the products as a JSON response
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch products', error });
  }
};

module.exports = { getProducts };