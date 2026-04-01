// frontend/src/pages/Products.js
// Shows all products in a grid

import React, { useState, useEffect } from 'react';
import { getAllProducts } from '../api';
import ProductCard from '../components/ProductCard';
import '../styles/Products.css';

function Products({ sessionId, onCartUpdate }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch {
        setError('Could not load products. Make sure the backend server is running.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p className="loading">Loading products...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="products-page section">
      <div className="container">
        <h1 className="page-title">Our Products</h1>
        <p className="page-subtitle">{products.length} items available</p>

        <div className="products-grid-full">
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              sessionId={sessionId}
              onCartUpdate={onCartUpdate}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
