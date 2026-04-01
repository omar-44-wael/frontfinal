// frontend/src/components/ProductCard.js
// A single product card shown in the grid
// sessionId prop is passed down from the page → here → api.js → backend → MySQL

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { addToCart } from '../api';
import '../styles/ProductCard.css';

function ProductCard({ product, sessionId, onCartUpdate }) {
  const [added, setAdded] = useState(false);   // show "Added!" briefly
  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    if (loading) return;
    setLoading(true);
    try {
      // Send sessionId + productId to backend → saved in MySQL cart table
      await addToCart(sessionId, product.id, 1);
      if (onCartUpdate) onCartUpdate();

      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } catch (err) {
      alert('Could not add to cart. Is the backend running?');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.name} className="product-card-image" />
      </Link>

      <div className="product-card-body">
        <h3 className="product-card-name">{product.name}</h3>
        <p className="product-card-price">${Number(product.price).toFixed(2)}</p>

        <div className="product-card-footer">
          <Link to={`/products/${product.id}`} className="product-card-link">
            View Details
          </Link>
          <button
            className={`product-card-btn ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
            disabled={loading}
          >
            {added ? '✓ Added!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
