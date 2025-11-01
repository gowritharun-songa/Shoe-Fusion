const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: false },
  price: { type: Number, required: true },
  description: { type: String, required: false },
  image: { type: String, required: false },
});

module.exports = mongoose.model('Product', productSchema);