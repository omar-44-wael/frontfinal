// frontend/src/App.js
// Root component — manages routing and the session ID
//
// KEY POINT about the session ID:
//   We generate a UUID once using crypto.randomUUID() and store it in
//   useState().  This lives only in React memory (RAM).
//   It is NEVER written to localStorage or sessionStorage.
//   Every page gets this sessionId as a prop so they can send it to
//   the backend, which uses it to look up the right cart rows in MySQL.

import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import About from './pages/About';
import Contact from './pages/Contact';

import { getCartItems } from './api';
import './styles/global.css';

function App() {
  // ── Session ID ──────────────────────────────────────────────────────────
  // crypto.randomUUID() creates a unique string like "a1b2-c3d4-..."
  // useState(() => ...) with a function runs only once on first render
  // This is pure React memory — no browser storage involved at all
  const [sessionId] = useState(() => crypto.randomUUID());

  // ── Cart Count ──────────────────────────────────────────────────────────
  // Just an integer shown as a badge on the Navbar cart icon
  const [cartCount, setCartCount] = useState(0);

  // Fetch the cart from MySQL and update the badge count
  // useCallback so we can safely use it in useEffect without warnings
  const refreshCartCount = useCallback(async () => {
    try {
      const items = await getCartItems(sessionId);
      // Sum up all quantities: [{qty:2}, {qty:3}] → 5
      const total = Array.isArray(items)
        ? items.reduce((sum, item) => sum + item.quantity, 0)
        : 0;
      setCartCount(total);
    } catch {
      setCartCount(0);
    }
  }, [sessionId]);

  // Load cart count once when the app first mounts
  useEffect(() => {
    refreshCartCount();
  }, [refreshCartCount]);

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />

      <main>
        <Routes>
          <Route path="/" element={<Home sessionId={sessionId} onCartUpdate={refreshCartCount} />} />
          <Route path="/products" element={<Products sessionId={sessionId} onCartUpdate={refreshCartCount} />} />
          <Route path="/products/:id" element={<ProductDetails sessionId={sessionId} onCartUpdate={refreshCartCount} />} />
          <Route path="/cart" element={<Cart sessionId={sessionId} onCartUpdate={refreshCartCount} />} />
          <Route path="/checkout" element={<Checkout sessionId={sessionId} onCartUpdate={refreshCartCount} />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
