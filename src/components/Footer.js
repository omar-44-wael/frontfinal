// frontend/src/components/Footer.js

import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{
      background: 'var(--color-dark)', color: '#aaa',
      padding: '40px 0 20px', marginTop: '80px'
    }}>
      <div className="container">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'space-between', marginBottom: '32px' }}>

          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', color: 'white', fontSize: '1.4rem', marginBottom: '10px' }}>
              ShopEasy<span style={{ color: 'var(--color-accent)' }}>.</span>
            </h3>
            <p style={{ fontSize: '0.9rem', maxWidth: '220px', lineHeight: 1.7 }}>
              Simple, honest shopping. All cart and order data stored in MySQL.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '14px', fontWeight: 600 }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[['/', 'Home'], ['/products', 'Products'], ['/cart', 'Cart'], ['/about', 'About'], ['/contact', 'Contact']].map(([path, label]) => (
                <li key={path}>
                  <Link to={path} style={{ color: '#aaa', fontSize: '0.9rem' }}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '14px', fontWeight: 600 }}>Contact</h4>
            <p style={{ fontSize: '0.9rem', lineHeight: 2 }}>
              📧 omer.wael1995@gail.com<br />
              📞 +20 101 404 4783<br />
              📍 Suez, Cairo
            </p>
          </div>

        </div>
        <div style={{ borderTop: '1px solid #333', paddingTop: '20px', textAlign: 'center', fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} ShopEasy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
