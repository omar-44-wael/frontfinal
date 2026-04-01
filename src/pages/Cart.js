import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCartItems, updateCartItem, removeFromCart } from '../api';
import '../styles/Cart.css';

function Cart({ sessionId, onCartUpdate }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load this session's cart from MySQL when page opens
  useEffect(() => {
    loadCart();
  }, []);

  async function loadCart() {
    try {
      const data = await getCartItems(sessionId);
      setCartItems(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load cart:', err);
    } finally {
      setLoading(false);
    }
  }

  // Update quantity in MySQL, then update local state
  async function handleQuantityChange(cartRowId, newQty) {
    const qty = parseInt(newQty);
    if (isNaN(qty) || qty < 1) return;

    try {
      await updateCartItem(cartRowId, qty);  // UPDATE cart SET quantity=? WHERE id=?

      // Update local state so the UI refreshes immediately
      setCartItems(prev =>
        prev.map(item => item.id === cartRowId ? { ...item, quantity: qty } : item)
      );
      if (onCartUpdate) onCartUpdate();
    } catch (err) {
      console.error('Failed to update quantity:', err);
    }
  }

  // Delete row from MySQL, then remove from local state
  async function handleRemove(cartRowId) {
    try {
      await removeFromCart(cartRowId);  // DELETE FROM cart WHERE id=?
      setCartItems(prev => prev.filter(item => item.id !== cartRowId));
      if (onCartUpdate) onCartUpdate();
    } catch (err) {
      console.error('Failed to remove item:', err);
    }
  }

  // Calculate grand total from MySQL data
  const total = cartItems.reduce((sum, item) => {
    return sum + Number(item.price) * item.quantity;
  }, 0);

  if (loading) return <p className="loading">Loading cart...</p>;

  return (
    <div className="cart-page section">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-icon">🛒</p>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/products" className="btn-primary" style={{ marginTop: '20px' }}>
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="cart-layout">

            {/* ── Left: cart rows from MySQL ── */}
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">

                  <img src={item.image} alt={item.name} className="cart-item-image" />

                  <div className="cart-item-info">
                    <h3 className="cart-item-name">{item.name}</h3>
                    <p className="cart-item-price">${Number(item.price).toFixed(2)} each</p>
                  </div>

                  {/* Quantity controls — every change hits MySQL */}
                  <div className="cart-item-controls">
                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >−</button>

                    <input
                      type="number"
                      className="qty-input"
                      value={item.quantity}
                      min="1"
                      onChange={e => handleQuantityChange(item.id, e.target.value)}
                    />

                    <button
                      className="qty-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >+</button>
                  </div>

                  <p className="cart-item-subtotal">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </p>

                  <button
                    className="cart-remove-btn"
                    onClick={() => handleRemove(item.id)}
                    title="Remove item"
                  >×</button>

                </div>
              ))}
            </div>

            {/* ── Right: order summary ── */}
            <div className="cart-summary">
              <h2 className="summary-title">Order Summary</h2>

              <div className="summary-lines">
                {cartItems.map(item => (
                  <div key={item.id} className="summary-line">
                    <span>{item.name} × {item.quantity}</span>
                    <span>${(Number(item.price) * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <hr style={{ margin: '16px 0', borderColor: 'var(--color-border)' }} />

              <div className="summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <Link to="/checkout" className="btn-primary checkout-btn">
                Proceed to Checkout →
              </Link>

              <Link to="/products" className="continue-shopping">
                ← Continue Shopping
              </Link>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
