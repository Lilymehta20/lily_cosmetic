/**
 * Lily Cosmetic — Main JavaScript
 * Product catalog, cart, search, forms, animations
 */

// ---- Price formatter (INR) ----
function formatPrice(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

// ---- Product Data (prices in ₹) ----
const PRODUCTS = [
  {
    id: 1,
    name: 'Rose Elixir Serum',
    category: 'skincare',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
    badge: 'Bestseller',
    description: 'Hydrating vitamin C serum with rosehip oil'
  },
  {
    id: 2,
    name: 'Velvet Matte Lipstick',
    category: 'makeup',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f210d989?w=400&q=80',
    badge: 'New',
    description: 'Long-wear matte finish in 12 shades'
  },
  {
    id: 3,
    name: 'Luminous Foundation',
    category: 'makeup',
    price: 2999,
    image: 'https://images.unsplash.com/photo-1631214524020-7e615f27a3e6?w=400&q=80',
    badge: null,
    description: 'Buildable medium coverage, SPF 20'
  },
  {
    id: 4,
    name: 'Midnight Bloom Parfum',
    category: 'fragrance',
    price: 7499,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&q=80',
    badge: 'Limited',
    description: 'Notes of jasmine, amber, and sandalwood'
  },
  {
    id: 5,
    name: 'Gentle Cream Cleanser',
    category: 'skincare',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80',
    badge: null,
    description: 'pH-balanced daily cleanser for all skin types'
  },
  {
    id: 6,
    name: 'Glow Highlighter Palette',
    category: 'makeup',
    price: 3499,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80',
    badge: 'Bestseller',
    description: 'Four shimmering shades for cheekbones & eyes'
  },
  {
    id: 7,
    name: 'Overnight Recovery Mask',
    category: 'skincare',
    price: 3999,
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4d8c510?w=400&q=80',
    badge: null,
    description: 'Peptide-rich mask for renewed morning skin'
  },
  {
    id: 8,
    name: 'Citrus Dawn Eau de Toilette',
    category: 'fragrance',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400&q=80',
    badge: 'New',
    description: 'Fresh bergamot and neroli daytime scent'
  }
];

// ---- State ----
let cart = JSON.parse(localStorage.getItem('lily_cart') || localStorage.getItem('lumea_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('lily_wishlist') || localStorage.getItem('lumea_wishlist') || '[]');
let activeFilter = 'all';

// ---- DOM Ready ----
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initProducts();
  initCategoryFilter();
  initCart();
  initSearch();
  initForms();
  initScrollAnimations();
  updateCartUI();
});

// ---- Preloader ----
function initPreloader() {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.style.opacity = '0';
      setTimeout(() => preloader.remove(), 500);
    }, 800);
  });
}

// ---- Navbar Scroll ----
function initNavbar() {
  const nav = document.getElementById('mainNav');
  const links = document.querySelectorAll('.nav-custom');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });

  // Close mobile menu on link click
  links.forEach((link) => {
    link.addEventListener('click', () => {
      const collapse = document.getElementById('navMenu');
      if (collapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(collapse)?.hide();
      }
    });
  });
}

// ---- Products ----
function initProducts() {
  renderProducts(PRODUCTS);
}

function renderProducts(products) {
  const grid = document.getElementById('productGrid');
  if (!products.length) {
    grid.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No products found in this category.</p></div>';
    return;
  }

  grid.innerHTML = products
    .map(
      (p) => `
    <div class="col-sm-6 col-lg-3 product-item" data-category="${p.category}">
      <article class="product-card" data-id="${p.id}">
        <div class="product-img-wrap">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
          <button class="product-wishlist ${wishlist.includes(p.id) ? 'active' : ''}" data-id="${p.id}" aria-label="Add to wishlist">
            <i class="bi bi-heart${wishlist.includes(p.id) ? '-fill' : ''}"></i>
          </button>
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="card-body">
          <span class="product-category">${p.category}</span>
          <h3 class="product-title">${p.name}</h3>
          <p class="text-muted small mb-0 flex-grow-0">${p.description}</p>
          <p class="product-price">${formatPrice(p.price)}</p>
          <button class="btn btn-rose rounded-pill btn-add" data-id="${p.id}">Add to Bag</button>
        </div>
      </article>
    </div>
  `
    )
    .join('');

  // Event listeners
  grid.querySelectorAll('.btn-add').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(Number(btn.dataset.id)));
  });

  grid.querySelectorAll('.product-wishlist').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWishlist(Number(btn.dataset.id), btn);
    });
  });
}

// ---- Category Filter ----
function initCategoryFilter() {
  document.querySelectorAll('.category-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.category-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeFilter = pill.dataset.filter;
      const filtered =
        activeFilter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeFilter);
      renderProducts(filtered);
    });
  });
}

// ---- Cart ----
function initCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');

  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your bag is empty!');
      return;
    }
    showToast('Checkout demo — connect your payment provider!');
  });
}

function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('visible');
  document.body.style.overflow = '';
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`${product.name} added to bag!`);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
  } else {
    saveCart();
    updateCartUI();
  }
}

function saveCart() {
  localStorage.setItem('lily_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const countEl = document.getElementById('cartCount');
  const itemsEl = document.getElementById('cartItems');
  const totalEl = document.getElementById('cartTotal');
  const emptyEl = document.getElementById('emptyCart');

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = formatPrice(subtotal);

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    itemsEl.querySelectorAll('.cart-item').forEach((el) => el.remove());
    return;
  }

  emptyEl.style.display = 'none';
  itemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" />
      <div class="flex-grow-1">
        <strong class="d-block">${item.name}</strong>
        <span class="text-rose-600">${formatPrice(item.price)}</span>
        <div class="cart-item-qty">
          <button class="qty-minus" data-id="${item.id}" aria-label="Decrease">−</button>
          <span>${item.qty}</span>
          <button class="qty-plus" data-id="${item.id}" aria-label="Increase">+</button>
        </div>
        <button class="cart-item-remove" data-id="${item.id}">Remove</button>
      </div>
    </div>
  `
    )
    .join('');

  itemsEl.querySelectorAll('.qty-minus').forEach((btn) => {
    btn.addEventListener('click', () => updateQty(Number(btn.dataset.id), -1));
  });
  itemsEl.querySelectorAll('.qty-plus').forEach((btn) => {
    btn.addEventListener('click', () => updateQty(Number(btn.dataset.id), 1));
  });
  itemsEl.querySelectorAll('.cart-item-remove').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(Number(btn.dataset.id)));
  });
}

// ---- Wishlist ----
function toggleWishlist(productId, btn) {
  const index = wishlist.indexOf(productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    btn.classList.remove('active');
    btn.querySelector('i').className = 'bi bi-heart';
    showToast('Removed from wishlist');
  } else {
    wishlist.push(productId);
    btn.classList.add('active');
    btn.querySelector('i').className = 'bi bi-heart-fill';
    showToast('Added to wishlist!');
  }
  localStorage.setItem('lily_wishlist', JSON.stringify(wishlist));
}

// ---- Search ----
function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  document.getElementById('searchBtn').addEventListener('click', () => {
    overlay.classList.remove('hidden');
    input.focus();
  });

  document.getElementById('closeSearch').addEventListener('click', () => {
    overlay.classList.add('hidden');
    input.value = '';
    results.innerHTML = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      overlay.classList.add('hidden');
    }
  });

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      results.innerHTML = '';
      return;
    }

    const matches = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );

    results.innerHTML = matches.length
      ? matches
          .map(
            (p) => `
        <div class="search-result-item" data-id="${p.id}">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <strong>${p.name}</strong>
            <span class="d-block text-muted small">${p.category} — ${formatPrice(p.price)}</span>
          </div>
        </div>
      `
          )
          .join('')
      : '<p class="text-muted">No products found.</p>';

    results.querySelectorAll('.search-result-item').forEach((item) => {
      item.addEventListener('click', () => {
        addToCart(Number(item.dataset.id));
        overlay.classList.add('hidden');
        input.value = '';
        results.innerHTML = '';
      });
    });
  });
}

// ---- Forms ----
function initForms() {
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    const msg = document.getElementById('newsletterMsg');
    msg.textContent = `Welcome! Check ${email} for your 15% discount code.`;
    msg.style.opacity = '1';
    e.target.reset();
    showToast('Subscribed successfully!');
    setTimeout(() => (msg.style.opacity = '0'), 5000);
  });

  document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('contactMsg');
    msg.textContent = 'Thank you! We will respond within 24 hours.';
    msg.style.opacity = '1';
    e.target.reset();
    showToast('Message sent!');
    setTimeout(() => (msg.style.opacity = '0'), 5000);
  });
}

// ---- Scroll Animations ----
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.product-card, .collection-card, .about-image-grid').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  const style = document.createElement('style');
  style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);
}

// ---- Toast ----
function showToast(message) {
  const toastEl = document.getElementById('liveToast');
  document.getElementById('toastBody').textContent = message;
  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toast.show();
}
