import React from 'react';
import './Kids.css';

const Kids = ({ addToCart }) => {
  const products = [
        { name: "Kids' Sneakers", price: 34.99, image: '/images/kids-shoes1.jpg' },
        { name: "Kids' Sandals", price: 24.99, image: '/images/kids-shoes2.jpg' },
        { name: "Kids' Boots", price: 49.99, image: '/images/kids-shoes3.jpg' },
        { name: "Kids' Running Shoes", price: 39.99, image: '/images/kids-shoes4.jpg' },
        { name: "Kids' Sports Shoes", price: 44.99, image: '/images/kids-shoes5.jpg' },
        { name: "Kids' Slip-on Shoes", price: 29.99, image: '/images/kids-shoes6.jpg' },
        { name: "Kids' Velcro Sneakers", price: 27.99, image: '/images/kids-shoes7.jpg' },
        { name: "Kids' High-top Sneakers", price: 54.99, image: '/images/kids-shoes8.jpg' },
        { name: "Kids' Canvas Shoes", price: 22.99, image: '/images/kids-shoes9.jpg' },
        { name: "Kids' Hiking Boots", price: 64.99, image: '/images/kids-shoes10.jpg' },
        { name: "Kids' Clogs", price: 19.99, image: '/images/kids-shoes11.jpg' },
        { name: "Kids' Ballet Flats", price: 29.99, image: '/images/kids-shoes12.jpg' },
        { name: "Kids' Moccasins", price: 34.99, image: '/images/kids-shoes13.jpg' },
        { name: "Kids' Waterproof Boots", price: 59.99, image: '/images/kids-shoes14.jpg' },
        { name: "Kids' Casual Shoes", price: 31.99, image: '/images/kids-shoes15.jpg' },
      ];


  return (
    <div className="kids">
      <h2>Kids' Collection</h2>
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

export default Kids;