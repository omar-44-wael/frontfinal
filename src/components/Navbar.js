// frontend/src/components/Navbar.js
// Top navigation bar — always visible on all pages

import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar({ cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">

        <Link to="/" className="navbar-logo">
          ShopEasy<span>.</span>
        </Link>

        {/* Hamburger for mobile */}
        <button
          className="navbar-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span><span></span><span></span>
        </button>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          {[
            ['/', 'Home'],
            ['/products', 'Products'],
            ['/about', 'About'],
            ['/contact', 'Contact'],
          ].map(([path, label]) => (
            <li key={path}>
              <Link
                to={path}
                className={isActive(path) ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >{label}</Link>
            </li>
          ))}

          <li>
            <Link
              to="/cart"
              className={`cart-link ${isActive('/cart') ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              🛒 Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
