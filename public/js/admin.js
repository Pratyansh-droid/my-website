// Admin API Functions
const ADMIN_API = {
  BASE: '/api/admin',
  PRODUCTS: '/api/products',
  ORDERS: '/api/orders',
  USERS: '/api/users'
};

// Initialize admin dashboard
document.addEventListener('DOMContentLoaded', () => {
  checkAdminAccess();
  loadDashboard();
  setupSidebarEvents();
});

// Check if user is admin
async function checkAdminAccess() {
  try {
    const response = await fetch(`${ADMIN_API.USERS}/profile`);
    if (!response.ok) {
      window.location.href = '/';
      return;
    }
    const user = await response.json();
    if (!user.isAdmin) {
      window.location.href = '/';
      return;
    }
    document.getElementById('adminUser').textContent = user.username;
  } catch (error) {
    window.location.href = '/';
  }
}

// Sidebar Navigation
function setupSidebarEvents() {
  document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href').startsWith('#/')) {
        return;
      }
      e.preventDefault();
      document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

function switchSection(sectionId) {
  document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');

  switch (sectionId) {
    case 'dashboard':
      loadDashboard();
      break;
    case 'products':
      loadProducts();
      break;
    case 'orders':
      loadOrders();
      break;
    case 'users':
      loadUsers();
      break;
  }
}

// Dashboard
async function loadDashboard() {
  try {
    const response = await fetch(`${ADMIN_API.BASE}/stats`);
    const stats = await response.json();

    document.getElementById('totalProducts').textContent = stats.products;
    document.getElementById('totalUsers').textContent = stats.users;
    document.getElementById('totalRevenue').textContent = `$${stats.revenue.toFixed(2)}`;
    document.getElementById('totalOrders').textContent = stats.orders;
  } catch (error) {
    console.error('Failed to load dashboard:', error);
  }
}

// Products Management
async function loadProducts() {
  try {
    const response = await fetch(`${ADMIN_API.BASE}/products`);
    const products = await response.json();

    const table = document.getElementById('productsTable');
    table.innerHTML = products.map(product => `
      <tr>
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>$${product.price.toFixed(2)}</td>
        <td>
          <span class="${product.stock > 0 ? 'in-stock' : 'out-of-stock'}">
            ${product.stock}
          </span>
        </td>
        <td>${product.rating.toFixed(1)}</td>
        <td>
          <button class="btn btn-edit btn-small" onclick="editProduct(${product.id})">Edit</button>
          <button class="btn btn-delete btn-small" onclick="deleteProduct(${product.id})">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load products:', error);
  }
}

function showAddProductForm() {
  document.getElementById('productId').value = '';
  document.getElementById('productModalTitle').textContent = 'Add New Product';
  document.querySelector('#productModal form').reset();
  document.getElementById('productModal').classList.add('active');
}

async function editProduct(productId) {
  try {
    const response = await fetch(`${ADMIN_API.PRODUCTS}/${productId}`);
    const product = await response.json();

    document.getElementById('productId').value = product.id;
    document.getElementById('productName').value = product.name;
    document.getElementById('productDescription').value = product.description || '';
    document.getElementById('productCategory').value = product.category;
    document.getElementById('productPrice').value = product.price;
    document.getElementById('productStock').value = product.stock;
    document.getElementById('productImage').value = product.image || '';

    document.getElementById('productModalTitle').textContent = 'Edit Product';
    document.getElementById('productModal').classList.add('active');
  } catch (error) {
    showAdminMessage('Failed to load product', 'error');
  }
}

async function saveProduct(event) {
  event.preventDefault();

  const productId = document.getElementById('productId').value;
  const product = {
    name: document.getElementById('productName').value,
    description: document.getElementById('productDescription').value,
    category: document.getElementById('productCategory').value,
    price: parseFloat(document.getElementById('productPrice').value),
    stock: parseInt(document.getElementById('productStock').value),
    image: document.getElementById('productImage').value
  };

  try {
    const url = productId
      ? `${ADMIN_API.BASE}/products/${productId}`
      : `${ADMIN_API.BASE}/products`;

    const method = productId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });

    if (response.ok) {
      closeProductModal();
      loadProducts();
      showAdminMessage(
        productId ? 'Product updated successfully' : 'Product added successfully',
        'success'
      );
    } else {
      showAdminMessage('Failed to save product', 'error');
    }
  } catch (error) {
    showAdminMessage('Save failed', 'error');
  }
}

async function deleteProduct(productId) {
  if (!confirm('Are you sure you want to delete this product?')) return;

  try {
    const response = await fetch(`${ADMIN_API.BASE}/products/${productId}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      loadProducts();
      showAdminMessage('Product deleted successfully', 'success');
    } else {
      showAdminMessage('Failed to delete product', 'error');
    }
  } catch (error) {
    showAdminMessage('Delete failed', 'error');
  }
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('active');
}

// Orders Management
async function loadOrders() {
  try {
    const response = await fetch(`${ADMIN_API.BASE}/orders`);
    const orders = await response.json();

    const table = document.getElementById('ordersTable');
    table.innerHTML = orders.map(order => `
      <tr>
        <td>#${order.id}</td>
        <td>${order.userId}</td>
        <td>$${order.totalAmount.toFixed(2)}</td>
        <td>
          <span class="status-badge status-${order.status}">
            ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </td>
        <td>${new Date(order.createdAt).toLocaleDateString()}</td>
        <td>
          <button class="btn btn-edit btn-small" onclick="showUpdateOrderStatus(${order.id}, '${order.status}')">
            Update
          </button>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Failed to load orders:', error);
  }
}

function showUpdateOrderStatus(orderId, currentStatus) {
  document.getElementById('orderId').value = orderId;
  document.getElementById('orderStatus').value = currentStatus;
  document.getElementById('orderModal').classList.add('active');
}

async function updateOrderStatus(event) {
  event.preventDefault();

  const orderId = document.getElementById('orderId').value;
  const status = document.getElementById('orderStatus').value;

  try {
    const response = await fetch(`${ADMIN_API.ORDERS}/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });

    if (response.ok) {
      closeOrderModal();
      loadOrders();
      showAdminMessage('Order status updated successfully', 'success');
    } else {
      showAdminMessage('Failed to update order', 'error');
    }
  } catch (error) {
    showAdminMessage('Update failed', 'error');
  }
}

function closeOrderModal() {
  document.getElementById('orderModal').classList.remove('active');
}

// Users Management
async function loadUsers() {
  try {
    // This would require a backend endpoint to get all users
    // For now, we'll show a placeholder
    const table = document.getElementById('usersTable');
    table.innerHTML = `
      <tr>
        <td colspan="6" style="text-align: center; padding: 2rem;">
          User management will be available soon
        </td>
      </tr>
    `;
  } catch (error) {
    console.error('Failed to load users:', error);
  }
}

// Logout
async function adminLogout() {
  try {
    await fetch(`${ADMIN_API.USERS}/logout`, { method: 'POST' });
    window.location.href = '/';
  } catch (error) {
    console.error('Logout failed:', error);
  }
}

// Messages
function showAdminMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = `message ${type}`;
  msg.textContent = text;
  msg.style.position = 'fixed';
  msg.style.top = '80px';
  msg.style.right = '20px';
  msg.style.zIndex = '9999';
  msg.style.maxWidth = '500px';
  document.body.appendChild(msg);

  setTimeout(() => msg.remove(), 3000);
}
