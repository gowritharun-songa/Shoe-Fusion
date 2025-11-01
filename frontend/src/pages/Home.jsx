import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <h2>Welcome to Shoe Fusion</h2>
      <p>Your one-stop shop for all your shoe needs!</p>

      {/* Men's Section */}
      <div className="section">
        <h3>Men's Collection</h3>
        <p>Explore our premium collection of men's shoes, perfect for every occasion.</p>
        <div className="section-images-row">
          <Link to="/men">
            <img src="/images/men-shoes1.jpg" alt="Men's Shoes 1" />
          </Link>
          <Link to="/men">
            <img src="/images/men-shoes2.jpg" alt="Men's Shoes 2" />
          </Link>
          <Link to="/men">
            <img src="/images/men-shoes3.jpg" alt="Men's Shoes 3" />
          </Link>
        </div>
      </div>

      {/* Women's Section */}
      <div className="section">
        <h3>Women's Collection</h3>
        <p>Discover stylish and comfortable shoes for women, designed for elegance.</p>
        <div className="section-images-row">
          <Link to="/women">
            <img src="/images/women-shoes1.jpg" alt="Women's Shoes 1" />
          </Link>
          <Link to="/women">
            <img src="/images/women-shoes2.jpg" alt="Women's Shoes 2" />
          </Link>
          <Link to="/women">
            <img src="/images/women-shoes3.jpg" alt="Women's Shoes 3" />
          </Link>
        </div>
      </div>

      {/* Kids' Section */}
      <div className="section">
        <h3>Kids' Collection</h3>
        <p>Find durable and fun shoes for kids that keep up with their adventures.</p>
        <div className="section-images-row">
          <Link to="/kids">
            <img src="/images/kids-shoes1.jpg" alt="Kids' Shoes 1" />
          </Link>
          <Link to="/kids">
            <img src="/images/kids-shoes2.jpg" alt="Kids' Shoes 2" />
          </Link>
          <Link to="/kids">
            <img src="/images/kids-shoes3.jpg" alt="Kids' Shoes 3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;