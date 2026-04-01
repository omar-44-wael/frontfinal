// frontend/src/pages/ProductDetails.js
// Shows one product in full detail
// sessionId is passed here so the Add to Cart button can send it to MySQL

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, addToCart } from '../api';
import '../styles/ProductDetails.css';

function ProductDetails({ sessionId, onCartUpdate }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  async function handleAddToCart() {
    try {
      // sessionId → backend → MySQL cart table
      await addToCart(sessionId, product.id, quantity);
      if (onCartUpdate) onCartUpdate();
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch {
      alert('Could not add to cart. Is the backend running?');
    }
  }

  if (loading) return <p className="loading">Loading...</p>;
  if (error) return <p className="error-msg">{error}</p>;
  if (!product) return null;

  return (
    <div className="product-details-page section">
      <div className="container">

        <div className="breadcrumb">
          <Link to="/">Home</Link> <span>/</span>
          <Link to="/products">Products</Link> <span>/</span>
          <span>{product.name}</span>
        </div>

        <div className="product-details-layout">

          {/* Image */}
          <div className="product-details-image-wrap">
            <img src={product.image} alt={product.name} className="product-details-image" />
          </div>

          {/* Info */}
          <div className="product-details-info">
            <h1 className="product-details-name">{product.name}</h1>
            <p className="product-details-price">${Number(product.price).toFixed(2)}</p>
            <p className="product-details-desc">{product.description}</p>

            <hr className="divider" />

            {/* Quantity picker */}
            <div className="quantity-section">
              <label className="quantity-label">Quantity:</label>
              <div className="quantity-controls">
                <button className="qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span className="qty-value">{quantity}</span>
                <button className="qty-btn" onClick={() => setQuantity(q => q + 1)}>+</button>
              </div>
            </div>

            <button
              className={`btn-primary details-add-btn ${added ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {added ? '✓ Added to Cart!' : '🛒 Add to Cart'}
            </button>

            <Link to="/products" className="back-link">← Back to Products</Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
