// frontend/src/pages/About.js
// Simple static About Us page — no backend needed

import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="section" style={{ minHeight: '70vh' }}>
      <div className="container">

        <h1 className="page-title">About Us</h1>
        <p className="page-subtitle">The story behind ShopEasy</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          marginBottom: '60px'
        }}>
          <div>
            <h2 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.8rem',
              color: 'var(--color-dark)',
              marginBottom: '20px',
              lineHeight: 1.3
            }}>
              We believe shopping should be simple.
            </h2>
            <p style={{ color: 'var(--color-muted)', lineHeight: 1.9, marginBottom: '16px' }}>
              ShopEasy was built with one goal in mind: a clean, honest online store
              with no dark patterns, no hidden fees, and no confusing checkout flows.
            </p>
            <p style={{ color: 'var(--color-muted)', lineHeight: 1.9, marginBottom: '24px' }}>
              This project uses React on the frontend and Node.js + MySQL on the backend.
              Every cart item and every order is stored in a real database — nothing in
              browser storage.
            </p>
            <Link to="/products" className="btn-primary">Shop Now</Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {[
              { number: '8+', label: 'Products' },
              { number: '100%', label: 'MySQL Storage' },
              { number: '30 days', label: 'Return Policy' },
              { number: 'Free', label: 'Shipping over $50' }
            ].map(stat => (
              <div key={stat.label} style={{
                background: 'var(--color-white)',
                borderRadius: 'var(--radius)',
                padding: '28px 20px',
                textAlign: 'center',
                boxShadow: 'var(--shadow)'
              }}>
                <p style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2rem',
                  color: 'var(--color-accent)',
                  fontWeight: 700,
                  marginBottom: '6px'
                }}>{stat.number}</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.6rem',
            color: 'var(--color-dark)',
            marginBottom: '32px',
            textAlign: 'center'
          }}>Our Values</h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {[
              { icon: '🎯', title: 'Simplicity', desc: 'No clutter, no confusion. Clean shopping from start to finish.' },
              { icon: '💬', title: 'Honesty', desc: 'Real prices, no hidden fees. What you see is exactly what you pay.' },
              { icon: '🗄️', title: 'Reliability', desc: 'Your cart and orders are saved in a real MySQL database — not in the browser.' }
            ].map(v => (
              <div key={v.title} style={{
                background: 'var(--color-white)',
                borderRadius: 'var(--radius)',
                padding: '32px 24px',
                boxShadow: 'var(--shadow)',
                textAlign: 'center'
              }}>
                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '16px' }}>{v.icon}</span>
                <h3 style={{ fontWeight: 700, color: 'var(--color-dark)', marginBottom: '10px' }}>{v.title}</h3>
                <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;
