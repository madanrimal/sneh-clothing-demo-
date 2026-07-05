const products = [
  {
    id: 'oversized-hoodie',
    name: 'Oversized Hoodie',
    category: 'Essentials',
    price: 2490,
    oldPrice: 2990,
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
    ],
    rating: 4.9,
    description: 'A soft oversized hoodie designed for comfort, movement, and elevated everyday styling.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Cream']
  },
  {
    id: 'street-shirt',
    name: 'Street Shirt',
    category: 'Weekend Wear',
    price: 1890,
    oldPrice: 2290,
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
    ],
    rating: 4.8,
    description: 'A clean silhouette that pairs well with denim, tailored trousers, or relaxed layers.',
    sizes: ['S', 'M', 'L'],
    colors: ['Sand', 'Olive']
  },
  {
    id: 'layered-jacket',
    name: 'Layered Jacket',
    category: 'Layering',
    price: 3290,
    oldPrice: 3890,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'
    ],
    rating: 4.7,
    description: 'A structured jacket built for transitional weather and polished daily wear.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Black', 'Taupe']
  },
  {
    id: 'daily-set',
    name: 'Daily Comfort Set',
    category: 'Essentials',
    price: 2190,
    oldPrice: 2590,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
    ],
    rating: 4.9,
    description: 'A relaxed co-ord set made for comfort, movement, and soft modern styling.',
    sizes: ['S', 'M', 'L'],
    colors: ['Ivory', 'Mauve']
  },
  {
    id: 'tailored-trouser',
    name: 'Tailored Trouser',
    category: 'Minimalist',
    price: 2790,
    oldPrice: 3190,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80'
    ],
    rating: 4.6,
    description: 'A refined trouser with a clean drape and structured finish for elevated dressing.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Charcoal', 'Navy']
  },
  {
    id: 'signature-bag',
    name: 'Signature Crossbody',
    category: 'Accessories',
    price: 1590,
    oldPrice: 1990,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'
    ],
    rating: 4.8,
    description: 'A compact everyday bag designed to complete your signature look.',
    sizes: ['One Size'],
    colors: ['Black', 'Gold']
  }
];

function formatPrice(value) {
  return `NPR ${value.toLocaleString()}`;
}

function renderFeaturedProducts(containerId, limit = 4) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = products.slice(0, limit);
  container.innerHTML = items.map((product) => `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}" />
      <div class="product-body">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>★ ${product.rating}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="product-price">
          <span class="current">${formatPrice(product.price)}</span>
          <span class="old">${formatPrice(product.oldPrice)}</span>
        </div>
        <div class="product-actions">
          <a href="product.html?id=${product.id}" class="btn btn-outline">View</a>
          <button class="btn btn-dark" onclick="addToCart('${product.id}')">Add</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderProducts(containerId, filters = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let filtered = [...products];
  if (filters.query) {
    const query = filters.query.toLowerCase();
    filtered = filtered.filter((product) => product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query));
  }
  if (filters.category) {
    filtered = filtered.filter((product) => product.category.toLowerCase() === filters.category.toLowerCase());
  }
  if (filters.sort === 'low') filtered.sort((a, b) => a.price - b.price);
  if (filters.sort === 'high') filtered.sort((a, b) => b.price - a.price);
  if (filters.sort === 'popular') filtered.sort((a, b) => b.rating - a.rating);

  if (!filtered.length) {
    container.innerHTML = '<div class="empty-state"><h3>No products match your filters.</h3></div>';
    return;
  }

  container.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}" />
      <div class="product-body">
        <div class="product-meta">
          <span>${product.category}</span>
          <span>★ ${product.rating}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="product-price">
          <span class="current">${formatPrice(product.price)}</span>
          <span class="old">${formatPrice(product.oldPrice)}</span>
        </div>
        <div class="product-actions">
          <a href="product.html?id=${product.id}" class="btn btn-outline">View</a>
          <button class="btn btn-dark" onclick="addToCart('${product.id}')">Add</button>
        </div>
      </div>
    </article>
  `).join('');
}

function getProductById(id) {
  return products.find((product) => product.id === id) || products[0];
}

function populateProductDetail() {
  const detail = document.getElementById('product-detail');
  if (!detail) return;
  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get('id'));
  document.title = `${product.name} | SNEH`;
  detail.innerHTML = `
    <div class="gallery">
      <img src="${product.gallery[0]}" alt="${product.name}" />
      <img src="${product.gallery[1]}" alt="${product.name}" />
    </div>
    <div class="detail-card">
      <p class="eyebrow">${product.category}</p>
      <h1>${product.name}</h1>
      <p>${product.description}</p>
      <div class="price-row">
        <h2>${formatPrice(product.price)}</h2>
        <span class="old">${formatPrice(product.oldPrice)}</span>
      </div>
      <p>★ ${product.rating} customer rating</p>
      <div>
        <strong>Sizes</strong>
        <div class="size-options">
          ${product.sizes.map((size) => `<button>${size}</button>`).join('')}
        </div>
      </div>
      <div>
        <strong>Colors</strong>
        <div class="color-options">
          ${product.colors.map((color) => `<button>${color}</button>`).join('')}
        </div>
      </div>
      <div class="qty-control">
        <button onclick="changeQuantity(-1)">-</button>
        <span id="qty-value">1</span>
        <button onclick="changeQuantity(1)">+</button>
      </div>
      <div class="product-actions">
        <button class="btn btn-dark" onclick="addToCart('${product.id}')">Add to Cart</button>
        <a href="cart.html" class="btn btn-outline">View Cart</a>
      </div>
    </div>
  `;
}

function changeQuantity(step) {
  const qtyValue = document.getElementById('qty-value');
  if (!qtyValue) return;
  let qty = Number(qtyValue.textContent) + step;
  qty = Math.max(1, qty);
  qtyValue.textContent = qty;
}
