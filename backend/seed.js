const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const Product = require('./models/Product');
const Service = require('./models/Service');

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected for seeding'))
  .catch((err) => console.log(err));

// Dummy data for products
const products = [
  {
    name: 'Men’s Running Shoes',
    category: 'Men',
    price: 59.99,
    description: 'Comfortable and lightweight running shoes for men.',
    image: '/images/men-shoes.jpg',
  },
  {
    name: 'Women’s Casual Sneakers',
    category: 'Women',
    price: 49.99,
    description: 'Stylish and durable sneakers for women.',
    image: '/images/women-shoes.jpg',
  },
  {
    name: 'Kids’ Sports Shoes',
    category: 'Kids',
    price: 39.99,
    description: 'Durable and comfortable sports shoes for kids.',
    image: '/images/kids-shoes.jpg',
  },
];

// Dummy data for services
const services = [
  {
    name: 'Shoe Customization',
    description: 'Design your own shoes with our customization service.',
    price: 29.99,
    image: '/images/customization.jpg',
  },
  {
    name: 'Shoe Repair',
    description: 'Professional repair services for your favorite shoes.',
    price: 19.99,
    image: '/images/repair.jpg',
  },
];

// Seed the database
const seedDatabase = async () => {
  try {
    // Clear existing data
    await Product.deleteMany();
    await Service.deleteMany();

    // Insert dummy data
    await Product.insertMany(products);
    await Service.insertMany(services);

    console.log('Database seeded successfully!');
    process.exit();
  } catch (err) {
    console.error('Error seeding the database:', err);
    process.exit(1);
  }
};

seedDatabase();