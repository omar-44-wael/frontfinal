import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);  // in a real app, send to backend here
  }

  const inputStyle = {
    width: '100%', padding: '12px 14px',
    border: '1.5px solid var(--color-border)',
    borderRadius: 'var(--radius)',
    fontFamily: 'var(--font-body)', fontSize: '0.95rem',
    outline: 'none', boxSizing: 'border-box'
  };

  return (
    <div className="section" style={{ minHeight: '70vh' }}>
      <div className="container">
        <h1 className="page-title">Contact Us</h1>
        <p className="page-subtitle">We'd love to hear from you.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>

          {/* Contact info */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--color-dark)', marginBottom: '24px' }}>
              Get In Touch
            </h2>
            {[
              { icon: '📧', label: 'Email', value: 'omer.wael1995@gmail.com' },
              { icon: '📞', label: 'Phone', value: '+20 101 404 4783' },
              { icon: '📍', label: 'Address', value: 'Suez, Egypt' },
              { icon: '⏰', label: 'Hours', value: 'Mon–Fri, 9AM – 6PM' }
            ].map(info => (
              <div key={info.label} style={{ display: 'flex', gap: '16px', marginBottom: '24px' }}>
                <span style={{
                  width: '44px', height: '44px', borderRadius: '50%',
                  background: 'var(--color-light)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.4rem', flexShrink: 0
                }}>{info.icon}</span>
                <div>
                  <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-dark)' }}>{info.label}</p>
                  <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>{info.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div style={{ background: 'var(--color-white)', borderRadius: 'var(--radius)', padding: '36px', boxShadow: 'var(--shadow)' }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <p style={{ fontSize: '3rem', marginBottom: '16px' }}>✅</p>
                <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-dark)', marginBottom: '10px' }}>Message Sent!</h3>
                <p style={{ color: 'var(--color-muted)' }}>Thanks! We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '24px', color: 'var(--color-dark)' }}>
                  Send a Message
                </h3>

                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 600 }}>Your Name</label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="John Smith" style={inputStyle} />
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 600 }}>Email Address</label>
                  <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="john@example.com" style={inputStyle} />
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', marginBottom: '6px', fontSize: '0.9rem', fontWeight: 600 }}>Message</label>
                  <textarea name="message" required value={form.message} onChange={handleChange} placeholder="How can we help?" rows="5" style={{ ...inputStyle, resize: 'vertical' }} />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '13px' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;
