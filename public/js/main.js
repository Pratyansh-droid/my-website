// Global State
const APP = {
  currentUser: null,
  cart: [],
  products: [],
  API_BASE: '/api'
};

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  loadProducts();
  loadCategories();
  checkAuthStatus();
  setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
  const hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }

  document.addEventListener('click', (e) => {
    const navMenu = document.getElementById('navMenu');
    if (navMenu && navMenu.classList && !e.target.closest('.navbar')) {
      navMenu.classList.remove('active');
    }
  });
}

function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  navMenu.classList.toggle('active');
}

// Auth Functions
async function checkAuthStatus() {
  try {
    const response = await fetch(`${APP.API_BASE}/users/profile`);
    if (response.ok) {
      const user = await response.json();
      APP.currentUser = user;
      updateAuthUI();
    }
  } catch (error) {
    console.log('Not logged in');
  }
}

function updateAuthUI() {
  const authNav = document.getElementById('authNav');
  if (APP.currentUser) {
    authNav.innerHTML = `
      <div class="user-menu">
        <a href="#" class="nav-link" onclick="showUserMenu(event)">
          👤 ${APP.currentUser.username}
        </a>
        <div class="user-dropdown" id="userDropdown" style="display: none;">
          <a href="#" onclick="showProfile()">My Profile</a>
          <a href="#" onclick="showOrders()">My Orders</a>
          ${APP.currentUser.isAdmin ? '<a href="#" onclick="goToAdmin()">Admin Panel</a>' : ''}
          <a href="#" onclick="handleLogout()">Logout</a>
        </div>
      </div>
    `;
  } else {
    authNav.innerHTML = '<a href="#" class="nav-link" onclick="showLoginModal()">Login</a>';
  }
}

function showUserMenu(event) {
  event.preventDefault();
  const dropdown = document.getElementById('userDropdown');
  dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
}

function showLoginModal() {
  document.getElementById('authModal').classList.add('active');
  switchTab('login');
}

function closeAuthModal() {
  document.getElementById('authModal').classList.remove('active');
}

function switchTab(tabName) {
  document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active-tab'));
  document.querySelectorAll('.tab-button').forEach(btn => btn.classList.remove('active'));

  if (tabName === 'login') {
    document.getElementById('loginForm').classList.add('active-tab');
    document.querySelectorAll('.tab-button')[0].classList.add('active');
  } else {
    document.getElementById('registerForm').classList.add('active-tab');
    document.querySelectorAll('.tab-button')[1].classList.add('active');
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch(`${APP.API_BASE}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    if (response.ok) {
      const data = await response.json();
      APP.currentUser = { username };
      updateAuthUI();
      closeAuthModal();
      showMessage('Login successful!', 'success');
      document.getElementById('loginForm').reset();
    } else {
      showMessage('Invalid username or password', 'error');
    }
  } catch (error) {
    showMessage('Login failed', 'error');
  }
}

async function handleRegister(event) {
  event.preventDefault();
  const fullName = document.getElementById('regFullName').value;
  const username = document.getElementById('regUsername').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  try {
    const response = await fetch(`${APP.API_BASE}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fullName, username, email, password })
    });

    if (response.ok) {
      APP.currentUser = { username };
      updateAuthUI();
      closeAuthModal();
      showMessage('Registration successful! Welcome to ShopHub', 'success');
      document.getElementById('registerForm').reset();
    } else {
      showMessage('Username or email already exists', 'error');
    }
  } catch (error) {
    showMessage('Registration failed', 'error');
  }
}

async function handleLogout() {
  try {
    await fetch(`${APP.API_BASE}/users/logout`, { method: 'POST' });
    APP.currentUser = null;
    updateAuthUI();
    showMessage('Logged out successfully', 'success');
  } catch (error) {
    console.error('Logout failed:', error);
  }
}

function showProfile() {
  console.log('Profile page - not implemented yet');
}

function showOrders() {
  console.log('Orders page - not implemented yet');
}

function goToAdmin() {
  window.location.href = '/admin.html';
}

// Product Functions
async function loadProducts() {
  try {
    const response = await fetch(`${APP.API_BASE}/products`);
    const products = await response.json();
    APP.products = products;
    displayProducts(products);
    displayFeaturedProducts(products.slice(0, 6));
  } catch (error) {
    console.error('Failed to load products:', error);
  }
}

function displayProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (products.length === 0) {
    grid.innerHTML = '<div class="products-message">No products available</div>';
    return;
  }

  grid.innerHTML = products.map(product => createProductCard(product)).join('');
}

function displayFeaturedProducts(products) {
  const grid = document.getElementById('featuredProducts');
  grid.innerHTML = products.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
  return `
    <div class="product-card">
      <div class="product-image" onclick="showProductDetail(${product.id})">
        ${product.image ? `<img src="${product.image}" alt="${product.name}">` : '📦'}
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <div class="product-name" onclick="showProductDetail(${product.id})" style="cursor: pointer;">
          ${product.name}
        </div>
        <div class="product-description">${product.description || 'Quality product'}</div>
        <div class="product-rating">
          <span class="stars">★★★★☆</span>
          <span>(${Math.floor(Math.random() * 100) + 20} reviews)</span>
        </div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <div class="stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}">
          ${product.stock > 0 ? 'In Stock' : 'Out of Stock'}
        </div>
        <div class="product-actions">
          <button class="btn btn-secondary" onclick="addToCart(${product.id})">
            Add to Cart
          </button>
          <button class="btn btn-secondary" onclick="addToWishlist(${product.id})" title="Add to Wishlist">
            ♡
          </button>
        </div>
      </div>
    </div>
  `;
}

async function showProductDetail(productId) {
  try {
    const response = await fetch(`${APP.API_BASE}/products/${productId}`);
    const product = await response.json();

    const reviewsHTML = product.reviews && product.reviews.length > 0
      ? product.reviews.map(review => `
          <div class="review-item">
            <div class="review-header">
              <div>
                <div class="review-author">${review.fullName}</div>
                <div class="review-date">${new Date(review.createdAt).toLocaleDateString()}</div>
              </div>
              <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
            </div>
            <div class="review-text">${review.comment}</div>
          </div>
        `).join('')
      : '<p>No reviews yet. Be the first to review!</p>';

    const container = document.getElementById('productDetailContainer');
    container.innerHTML = `
      <div class="product-detail-image">${product.image ? `<img src="${product.image}">` : '📦'}</div>
      <div class="product-detail-info">
        <h2>${product.name}</h2>
        <div class="product-category">${product.category}</div>
        <div class="product-detail-price">$${product.price.toFixed(2)}</div>
        <div class="detail-rating">
          <span class="stars">★★★★☆</span>
          <span>(${Math.floor(Math.random() * 100) + 20} reviews)</span>
        </div>
        <p class="detail-description">${product.description || 'Premium quality product'}</p>
        <div class="stock-status ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}">
          ${product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
        </div>
        <div class="detail-quantity">
          <label>Quantity:</label>
          <input type="number" id="detailQuantity" min="1" max="${product.stock}" value="1">
        </div>
        <div class="detail-actions">
          <button class="btn btn-primary" onclick="addProductToCart(${product.id})">
            Add to Cart
          </button>
          <button class="btn btn-secondary">Buy Now</button>
        </div>

        <div class="reviews-section">
          <h3>Reviews</h3>
          ${APP.currentUser ? `
            <div class="review-form">
              <h4>Write a Review</h4>
              <div class="form-group">
                <label>Rating:</label>
                <div class="star-rating" id="ratingStars">
                  ${[1,2,3,4,5].map(i => `<span data-rating="${i}">★</span>`).join('')}
                </div>
              </div>
              <div class="form-group">
                <textarea placeholder="Share your thoughts..."></textarea>
              </div>
              <button class="btn btn-primary" onclick="submitReview(${product.id})">Submit Review</button>
            </div>
          ` : '<p>Login to write a review</p>'}
          <div id="reviewsList">
            ${reviewsHTML}
          </div>
        </div>
      </div>
    `;

    // Setup star rating
    document.querySelectorAll('#ratingStars span').forEach(star => {
      star.addEventListener('click', function() {
        const rating = this.dataset.rating;
        document.querySelectorAll('#ratingStars span').forEach((s, idx) => {
          s.classList.toggle('active', idx < rating);
        });
        this.dataset.selectedRating = rating;
      });
    });

    document.getElementById('productModal').classList.add('active');
  } catch (error) {
    console.error('Failed to load product details:', error);
  }
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('active');
}

async function loadCategories() {
  try {
    const response = await fetch(`${APP.API_BASE}/products/categories/list`);
    const categories = await response.json();

    const categoryDropdown = document.getElementById('categoryDropdown');
    const categoryFilter = document.getElementById('categoryFilter');

    const dropdownHTML = categories.map(cat => `<li><a href="#" onclick="filterByCategory('${cat}')">${cat}</a></li>`).join('');
    categoryDropdown.innerHTML = dropdownHTML;

    const filterHTML = categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
    categoryFilter.innerHTML = '<option value="all">All Categories</option>' + filterHTML;
  } catch (error) {
    console.error('Failed to load categories:', error);
  }
}

function filterByCategory(category) {
  document.getElementById('categoryFilter').value = category;
  filterProducts();
}

function filterProducts() {
  const category = document.getElementById('categoryFilter').value;
  if (category === 'all') {
    displayProducts(APP.products);
  } else {
    const filtered = APP.products.filter(p => p.category === category);
    displayProducts(filtered);
  }
}

// Cart Functions
function loadCart() {
  const saved = localStorage.getItem('cart');
  if (saved) {
    APP.cart = JSON.parse(saved);
    updateCartCount();
  }
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(APP.cart));
  updateCartCount();
}

function updateCartCount() {
  const count = APP.cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cartCount').textContent = count;
}

function addToCart(productId) {
  const product = APP.products.find(p => p.id === productId);
  if (!product) return;

  addProductToCart(productId);
}

function addProductToCart(productId) {
  const product = APP.products.find(p => p.id === productId);
  if (!product || product.stock === 0) {
    showMessage('Product out of stock', 'error');
    return;
  }

  const quantity = parseInt(document.getElementById('detailQuantity')?.value || 1);
  const existing = APP.cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    APP.cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      quantity: quantity
    });
  }

  saveCart();
  showMessage(`${product.name} added to cart!`, 'success');
  closeProductModal();
}

function addToWishlist(productId) {
  const product = APP.products.find(p => p.id === productId);
  showMessage(`${product.name} added to wishlist!`, 'info');
}

function openCart() {
  displayCart();
  document.getElementById('cartModal').classList.add('active');
}

function closeCart() {
  document.getElementById('cartModal').classList.remove('active');
}

function displayCart() {
  const cartItems = document.getElementById('cartItems');
  
  if (APP.cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    document.querySelector('.cart-summary').style.display = 'none';
    return;
  }

  document.querySelector('.cart-summary').style.display = 'block';
  cartItems.innerHTML = APP.cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">$${item.price.toFixed(2)}</div>
      </div>
      <div class="cart-item-quantity">
        <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">−</button>
        <input type="number" value="${item.quantity}" onchange="setQuantity(${index}, this.value)" style="width: 50px; text-align: center; border: 1px solid #ddd; padding: 0.3rem;">
        <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
      </div>
      <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    </div>
  `).join('');

  updateCartSummary();
}

function updateQuantity(index, change) {
  APP.cart[index].quantity += change;
  if (APP.cart[index].quantity <= 0) {
    removeFromCart(index);
  } else {
    saveCart();
    displayCart();
  }
}

function setQuantity(index, value) {
  const qty = parseInt(value);
  if (qty <= 0) {
    removeFromCart(index);
  } else {
    APP.cart[index].quantity = qty;
    saveCart();
    displayCart();
  }
}

function removeFromCart(index) {
  APP.cart.splice(index, 1);
  saveCart();
  displayCart();
  if (APP.cart.length === 0) {
    displayCart();
  }
}

function updateCartSummary() {
  const subtotal = APP.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
  document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

function proceedToCheckout() {
  if (!APP.currentUser) {
    showMessage('Please login to checkout', 'info');
    closeCart();
    showLoginModal();
    return;
  }

  if (APP.cart.length === 0) {
    showMessage('Your cart is empty', 'info');
    return;
  }

  displayCheckout();
  closeCart();
  document.getElementById('checkoutModal').classList.add('active');
}

function displayCheckout() {
  const subtotal = APP.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const checkoutItems = document.getElementById('checkoutItems');
  checkoutItems.innerHTML = APP.cart.map(item => `
    <div class="checkout-item">
      <span>${item.name} x ${item.quantity}</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    </div>
  `).join('');

  checkoutItems.innerHTML += `
    <div class="checkout-item" style="border-top: 2px solid white; padding-top: 0.5rem; margin-top: 0.5rem;">
      <span>Tax (10%)</span>
      <span>$${tax.toFixed(2)}</span>
    </div>
  `;

  document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
}

function closeCheckout() {
  document.getElementById('checkoutModal').classList.remove('active');
}

async function placeOrder(event) {
  event.preventDefault();

  const shippingAddress = document.getElementById('shippingAddress').value;
  const totalAmount = APP.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1;

  try {
    const response = await fetch(`${APP.API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: APP.cart,
        totalAmount,
        shippingAddress
      })
    });

    if (response.ok) {
      APP.cart = [];
      saveCart();
      closeCheckout();
      showMessage('Order placed successfully! Thank you for your purchase.', 'success');
      document.querySelector('form').reset();
    } else {
      showMessage('Failed to place order', 'error');
    }
  } catch (error) {
    showMessage('Order placement failed', 'error');
  }
}

// Reviews
function submitReview(productId) {
  const selectedRating = document.querySelector('#ratingStars span.active:last-child')?.dataset.rating;
  const comment = document.querySelector('.review-form textarea').value;

  if (!selectedRating) {
    showMessage('Please select a rating', 'error');
    return;
  }

  console.log('Review submitted:', { productId, rating: selectedRating, comment });
  showMessage('Thank you for your review!', 'success');
}

// Messages
function showMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = `message ${type}`;
  msg.textContent = text;
  document.body.insertBefore(msg, document.body.firstChild);

  setTimeout(() => msg.remove(), 3000);
}

// Navigation scroll highlight
window.addEventListener('scroll', () => {
  const sections = ['home', 'products'];
  let current = 'home';

  sections.forEach(section => {
    const element = document.getElementById(section);
    if (element && element.offsetTop <= window.scrollY) {
      current = section;
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
