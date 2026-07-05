const CART_KEY = 'sneh-cart';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity });
  }
  saveCart(cart);
  updateCartCount();
  window.location.href = 'cart.html';
}

function updateCartCount() {
  const countEl = document.getElementById('cart-count');
  if (!countEl) return;
  const cart = getCart();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  countEl.textContent = count;
}

function getCartItems() {
  return getCart().map((item) => ({ ...item, product: getProductById(item.id) }));
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  if (!container || !subtotalEl || !totalEl) return;

  const items = getCartItems();
  if (!items.length) {
    container.innerHTML = '<div class="empty-state"><h3>Your cart is empty.</h3><a class="btn btn-dark" href="shop.html">Continue Shopping</a></div>';
    subtotalEl.textContent = formatPrice(0);
    totalEl.textContent = formatPrice(0);
    return;
  }

  container.innerHTML = items.map(({ product, quantity }) => `
    <tr>
      <td>
        <div class="cart-item-info">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <strong>${product.name}</strong><br />
            <small>${product.category}</small>
          </div>
        </div>
      </td>
      <td>${formatPrice(product.price)}</td>
      <td>
        <div class="qty-control">
          <button onclick="adjustQuantity('${product.id}', -1)">-</button>
          <span>${quantity}</span>
          <button onclick="adjustQuantity('${product.id}', 1)">+</button>
        </div>
      </td>
      <td>${formatPrice(product.price * quantity)}</td>
      <td><button class="btn btn-outline" onclick="removeFromCart('${product.id}')">Remove</button></td>
    </tr>
  `).join('');

  const subtotal = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
  const shipping = subtotal > 0 ? 250 : 0;
  subtotalEl.textContent = formatPrice(subtotal);
  totalEl.textContent = formatPrice(subtotal + shipping);
}

function adjustQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

function placeOrder() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  const data = new FormData(form);
  const name = data.get('name');
  const email = data.get('email');
  const message = `Thank you ${name} for ordering from SNEH. We will contact you shortly at ${email}.`;
  const success = document.getElementById('order-success');
  if (success) {
    success.innerHTML = `<div class="success-message">${message}</div>`;
  }
  form.reset();
  clearCart();
}
