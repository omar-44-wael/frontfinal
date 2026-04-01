import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getOrderItems } from '../api';

function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const [items, setItems] = useState([]);

  // Load the order items from MySQL so we can show what was ordered
  useEffect(() => {
    if (!orderId) return;
    async function loadItems() {
      try {
        const data = await getOrderItems(orderId);
        setItems(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Could not load order items:', err);
      }
    }
    loadItems();
  }, [orderId]);

  const total = items.reduce((sum, i) => sum + Number(i.price) * i.quantity, 0);

  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 20px'
    }}>
      <div style={{ maxWidth: '520px', width: '100%', textAlign: 'center' }}>

        {/* Big green checkmark */}
        <div style={{
          width: '88px', height: '88px',
          borderRadius: '50%',
          background: '#e8f8ef',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2.4rem',
          margin: '0 auto 24px'
        }}>✓</div>

        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '2rem',
          color: 'var(--color-dark)',
          marginBottom: '10px'
        }}>
          Order Placed!
        </h1>

        {orderId && (
          <p style={{
            display: 'inline-block',
            background: 'var(--color-light)',
            padding: '8px 22px',
            borderRadius: '20px',
            fontWeight: 600,
            color: 'var(--color-accent)',
            marginBottom: '20px'
          }}>
            Order #{orderId}
          </p>
        )}

        <p style={{ color: 'var(--color-muted)', lineHeight: 1.7, marginBottom: '28px' }}>
          Thank you! Your order has been saved to our database. We'll prepare it right away.
        </p>

        {/* Show the order items retrieved from MySQL */}
        {items.length > 0 && (
          <div style={{
            background: 'var(--color-white)',
            borderRadius: 'var(--radius)',
            padding: '20px 24px',
            boxShadow: 'var(--shadow)',
            textAlign: 'left',
            marginBottom: '28px'
          }}>
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.1rem',
              marginBottom: '14px',
              color: 'var(--color-dark)'
            }}>
              Items Ordered
            </h3>

            {items.map(item => (
              <div key={item.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid var(--color-border)',
                fontSize: '0.9rem'
              }}>
                <span style={{ color: 'var(--color-text)' }}>
                  {item.name} <span style={{ color: 'var(--color-muted)' }}>× {item.quantity}</span>
                </span>
                <span style={{ fontWeight: 600 }}>
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingTop: '12px',
              fontWeight: 700,
              fontSize: '1rem',
              color: 'var(--color-dark)'
            }}>
              <span>Total Paid</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        )}

        <Link to="/products" className="btn-primary">
          Continue Shopping
        </Link>

      </div>
    </div>
  );
}

export default OrderSuccess;
