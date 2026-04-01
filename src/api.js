// frontend/src/api.js
// Every function here talks to the backend (MySQL via Express)
// NO localStorage is used anywhere in this file
// sessionId is always passed in from App.js (held in React state/memory)

const BASE_URL = 'final-back-end-production-bcdc.up.railway.app';

// Products 

export async function getAllProducts() {
  const res = await fetch(`${BASE_URL}/products`);
  return res.json();
}

export async function getProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  return res.json();
}

//  Cart 
// Every cart call includes sessionId so MySQL knows which cart belongs to who

// Get all cart items for this session from MySQL
export async function getCartItems(sessionId) {
  const res = await fetch(`${BASE_URL}/cart/${sessionId}`);
  return res.json();
}

// Add a product to MySQL cart for this session
export async function addToCart(sessionId, productId, quantity = 1) {
  const res = await fetch(`${BASE_URL}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      session_id: sessionId,
      product_id: productId,
      quantity: quantity
    })
  });
  return res.json();
}

// Update the quantity of a cart row in MySQL
export async function updateCartItem(cartRowId, quantity) {
  const res = await fetch(`${BASE_URL}/cart/${cartRowId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity })
  });
  return res.json();
}

// Remove one item from MySQL cart
export async function removeFromCart(cartRowId) {
  const res = await fetch(`${BASE_URL}/cart/${cartRowId}`, {
    method: 'DELETE'
  });
  return res.json();
}

// Clear the entire cart for this session from MySQL (called after order placed)
export async function clearCart(sessionId) {
  const res = await fetch(`${BASE_URL}/cart/session/${sessionId}`, {
    method: 'DELETE'
  });
  return res.json();
}

// Orders 

// Place an order — saves to MySQL orders + order_items tables, clears cart
export async function placeOrder(orderData) {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData)
  });
  return res.json();
}

// Get items that belong to one specific order (for confirmation page)
export async function getOrderItems(orderId) {
  const res = await fetch(`${BASE_URL}/orders/${orderId}/items`);
  return res.json();
}
