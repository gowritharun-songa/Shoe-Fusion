import React from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';

const Navbar = ({ cartItems }) => {
  return (
    <nav className="navbar">
      <h1>Shoe Fusion</h1>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/men">Men</Link></li>
        <li><Link to="/women">Women</Link></li>
        <li><Link to="/kids">Kids</Link></li>
        <li><Link to="/customize">Customize</Link></li>
        <li><Link to="/repair">Repair</Link></li>
      </ul>
      <div className="cart-icon">
        <Link to="/cart">
          <i className="fas fa-shopping-cart cart">Cart</i>
          <span className="cart-count">{cartItems.length}</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;