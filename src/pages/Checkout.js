import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCartItems, placeOrder } from '../api';
import '../styles/Checkout.css';

function Checkout({ sessionId, onCartUpdate }) {
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    address: ''
  });

  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // Load cart items from MySQL for this session
  useEffect(() => {
    async function loadCart() {
      try {
        const data = await getCartItems(sessionId);
        if (!Array.isArray(data) || data.length === 0) {
          navigate('/cart');  // redirect if cart is empty
          return;
        }
        setCartItems(data);
      } catch (err) {
        console.error('Failed to load cart:', err);
      } finally {
        setLoading(false);
      }
    }
    loadCart();
  }, [sessionId, navigate]);

  // Update one field in formData when user types
  function handleChange(e) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors(prev => ({ ...prev, [e.target.name]: '' }));
    }
  }

  // Validate all fields before submitting
  function validate() {
    const errs = {};
    if (!formData.customer_name.trim()) errs.customer_name = 'Please enter your name.';
    if (!formData.email.trim()) errs.email = 'Please enter your email.';
    else if (!formData.email.includes('@')) errs.email = 'Please enter a valid email.';
    if (!formData.address.trim()) errs.address = 'Please enter your address.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const total = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

    setSubmitting(true);

    try {
      // Send to backend:
      //   - customer info
      //   - session_id so backend can clear this cart in MySQL
      //   - items[] so backend can save them to order_items table
      const result = await placeOrder({
        customer_name: formData.customer_name,
        email: formData.email,
        address: formData.address,
        total_price: total.toFixed(2),
        session_id: sessionId,
        items: cartItems.map(item => ({
          product_id: item.product_id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        }))
      });

      // Tell navbar to refresh cart count (will be 0 now)
      if (onCartUpdate) onCartUpdate();

      // Go to order confirmation page
      navigate(`/order-success?orderId=${result.orderId}`);

    } catch (err) {
      alert('Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  const total = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  if (loading) return <p className="loading">Loading...</p>;

  return (
    <div className="checkout-page section">
      <div className="container">
        <h1 className="page-title">Checkout</h1>
        <p className="page-subtitle">Fill in your details to place your order</p>

        <div className="checkout-layout">

          {/* ── Left: form ── */}
          <form className="checkout-form" onSubmit={handleSubmit} noValidate>
            <h2 className="form-section-title">Your Information</h2>

            <div className="form-group">
              <label htmlFor="customer_name">Full Name *</label>
              <input
                type="text"
                id="customer_name"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                placeholder="e.g. John Smith"
                className={errors.customer_name ? 'input-error' : ''}
              />
              {errors.customer_name && <span className="field-error">{errors.customer_name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. john@example.com"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="address">Delivery Address *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Street, City, Country"
                rows="3"
                className={errors.address ? 'input-error' : ''}
              />
              {errors.address && <span className="field-error">{errors.address}</span>}
            </div>

            <div className="payment-note">
              💳 Cash on delivery only.
            </div>

            <button
              type="submit"
              className="btn-primary place-order-btn"
              disabled={submitting}
            >
              {submitting ? 'Placing Order...' : 'Place Order →'}
            </button>
          </form>

          {/* ── Right: order summary ── */}
          <div className="checkout-summary">
            <h2 className="form-section-title">Your Order</h2>

            <div className="checkout-items">
              {cartItems.map(item => (
                <div key={item.id} className="checkout-item">
                  <img src={item.image} alt={item.name} className="checkout-item-img" />
                  <div className="checkout-item-details">
                    <p className="checkout-item-name">{item.name}</p>
                    <p className="checkout-item-qty">Qty: {item.quantity}</p>
                  </div>
                  <p className="checkout-item-price">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <hr style={{ borderColor: 'var(--color-border)', margin: '16px 0' }} />

            <div className="checkout-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Checkout;
