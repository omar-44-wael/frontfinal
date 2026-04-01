import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllProducts } from '../api';
import ProductCard from '../components/ProductCard';
import '../styles/Home.css';

function Home({ sessionId, onCartUpdate }) {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const all = await getAllProducts();
        setFeaturedProducts(all.slice(0, 4));
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="home-page">

      {/* ── Hero ── */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="hero-label">New Collection 2026</p>
            <h1 className="hero-title">
              Shop What You<br />
              <span>Actually</span> Love
            </h1>
            <p className="hero-desc">
              Handpicked products at honest prices. Simple shopping, no distractions.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn-primary">Shop Now</Link>
              <Link to="/about" className="btn-outline">Learn More</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-circle"><span>🛍️</span></div>
            <div className="hero-badge">Free Shipping</div>
          </div>
        </div>
      </section>

      {/* ── Trust strip ── */}
      <section className="features-strip">
        <div className="container features-inner">
          {[
            { icon: '🚚', title: 'Free Shipping', sub: 'On orders over $50' },
            { icon: '↩️', title: 'Easy Returns', sub: '30 day return policy' },
            { icon: '🔒', title: 'Secure Checkout', sub: 'Your data is safe' },
          ].map(f => (
            <div key={f.title} className="feature-item">
              <span className="feature-icon">{f.icon}</span>
              <div>
                <strong>{f.title}</strong>
                <p>{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured products ── */}
      <section className="section featured-section">
        <div className="container">
          <h2 className="page-title">Featured Products</h2>
          <p className="page-subtitle">Handpicked favorites from our collection</p>

          {loading ? (
            <p className="loading">Loading products...</p>
          ) : (
            <>
              <div className="products-grid">
                {featuredProducts.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    sessionId={sessionId}
                    onCartUpdate={onCartUpdate}
                  />
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: '40px' }}>
                <Link to="/products" className="btn-outline">View All Products →</Link>
              </div>
            </>
          )}
        </div>
      </section>

    </div>
  );
}

export default Home;
