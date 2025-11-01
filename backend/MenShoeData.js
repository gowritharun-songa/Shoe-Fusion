const axios = require('axios');

const additionalProducts = [
  { 
    name: "Men's Running Shoes", 
    price: 69.99, 
    image: '/images/men-shoes1.jpg', 
    description: "Lightweight running shoes designed for comfort and performance.", 
    category: "Sports" 
  },
  { 
    name: "Men's Formal Shoes", 
    price: 89.99, 
    image: '/images/men-shoes2.jpg', 
    description: "Classic formal shoes perfect for business meetings and special occasions.", 
    category: "Formal" 
  },
  { 
    name: "Men's Hiking Boots", 
    price: 109.99, 
    image: '/images/men-shoes3.jpg', 
    description: "Durable hiking boots built to withstand tough terrains.", 
    category: "Outdoor" 
  },
  { 
    name: "Men's Loafers", 
    price: 79.99, 
    image: '/images/men-shoes4.jpg', 
    description: "Comfortable loafers ideal for casual and semi-formal settings.", 
    category: "Casual" 
  },
  { 
    name: "Men's Sneakers", 
    price: 74.99, 
    image: '/images/men-shoes5.jpg', 
    description: "Trendy sneakers suitable for daily wear and outings.", 
    category: "Casual" 
  },
  { 
    name: "Men's Sports Shoes", 
    price: 84.99, 
    image: '/images/men-shoes6.jpg', 
    description: "High-performance sports shoes for various athletic activities.", 
    category: "Sports" 
  },
  { 
    name: "Men's Slip-ons", 
    price: 59.99, 
    image: '/images/men-shoes7.jpg', 
    description: "Easy-to-wear slip-ons offering a mix of style and comfort.", 
    category: "Casual" 
  },
  { 
    name: "Men's Casual Shoes", 
    price: 89.99, 
    image: '/images/men-shoes8.jpg', 
    description: "Versatile casual shoes for everyday wear.", 
    category: "Casual" 
  },
  { 
    name: "Men's Driving Moccasins", 
    price: 79.99, 
    image: '/images/men-shoes9.jpg', 
    description: "Stylish driving moccasins for ultimate comfort and elegance.", 
    category: "Casual" 
  },
  { 
    name: "Men's Chelsea Boots", 
    price: 129.99, 
    image: '/images/men-shoes10.jpg', 
    description: "Sophisticated Chelsea boots perfect for formal and casual occasions.", 
    category: "Formal" 
  },
  { 
    name: "Men's Derby Shoes", 
    price: 99.99, 
    image: '/images/men-shoes11.jpg', 
    description: "Polished Derby shoes to complement your business attire.", 
    category: "Formal" 
  },
  { 
    name: "Men's Oxford Shoes", 
    price: 119.99, 
    image: '/images/men-shoes12.jpg', 
    description: "Elegant Oxford shoes that blend style and sophistication.", 
    category: "Formal" 
  },
];

axios
  .post('http://localhost:5000/api/products', additionalProducts)
  .then((response) => {
    console.log('Additional products inserted:', response.data);
  })
  .catch((error) => {
    console.error('Error inserting additional products:', error.response?.data || error.message);
  });

