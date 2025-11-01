import React from 'react';
import './Women.css';

const Women = ({ addToCart }) => {
  const products = [
    { name: "Women's Formal Heels", price: 69.99, image: '/images/women-shoes3.jpg' },
  { name: "Women's Sandals", price: 39.99, image: '/images/women-shoes4.jpg' },
  { name: "Women's Flats", price: 29.99, image: '/images/women-shoes5.jpg' },
  { name: "Women's Sneakers", price: 54.99, image: '/images/women-shoes6.jpg' },
  { name: "Women's Ballet Flats", price: 34.99, image: '/images/women-shoes7.jpg' },
  { name: "Women's Wedge Sandals", price: 49.99, image: '/images/women-shoes8.jpg' },
  { name: "Women's Running Shoes", price: 74.99, image: '/images/women-shoes9.jpg' },
  { name: "Women's Party Heels", price: 89.99, image: '/images/women-shoes10.jpg' },
  { name: "Women's Slippers", price: 19.99, image: '/images/women-shoes11.jpg' },
  { name: "Women's Hiking Boots", price: 79.99, image: '/images/women-shoes12.jpg' },
  { name: "Women's Peep Toe Heels", price: 64.99, image: '/images/women-shoes13.jpg' },
  { name: "Women's Cross Strap Sandals", price: 39.99, image: '/images/women-shoes14.jpg' },
  { name: "Women's Sports Slides", price: 29.99, image: '/images/women-shoes15.jpg' },
  { name: "Women's Platform Heels", price: 79.99, image: '/images/women-shoes16.jpg' },
  { name: "Women's Lace-up Boots", price: 89.99, image: '/images/women-shoes17.jpg' },
  ];

  return (
    <div className="women">
      <h2>Women's Collection</h2>
      <div className="products">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Women;