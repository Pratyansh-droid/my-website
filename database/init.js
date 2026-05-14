const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'ecommerce.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      fullName TEXT,
      address TEXT,
      phone TEXT,
      isAdmin INTEGER DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Products table
  db.run(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      category TEXT NOT NULL,
      image TEXT,
      stock INTEGER DEFAULT 0,
      rating REAL DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Orders table
  db.run(`
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      totalAmount REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      shippingAddress TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(userId) REFERENCES users(id)
    )
  `);

  // Order items table
  db.run(`
    CREATE TABLE IF NOT EXISTS orderItems (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderId INTEGER NOT NULL,
      productId INTEGER NOT NULL,
      quantity INTEGER NOT NULL,
      price REAL NOT NULL,
      FOREIGN KEY(orderId) REFERENCES orders(id),
      FOREIGN KEY(productId) REFERENCES products(id)
    )
  `);

  // Reviews table
  db.run(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productId INTEGER NOT NULL,
      userId INTEGER NOT NULL,
      rating INTEGER NOT NULL,
      comment TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(productId) REFERENCES products(id),
      FOREIGN KEY(userId) REFERENCES users(id)
    )
  `);

  // Insert sample products
  const sampleProducts = [
    { name: 'Premium Wireless Headphones', description: 'High-quality sound with noise cancellation', price: 199.99, category: 'Electronics', stock: 50, image: 'product1.jpg' },
    { name: 'Smart Watch Pro', description: 'Advanced fitness tracking and notifications', price: 299.99, category: 'Electronics', stock: 30, image: 'product2.jpg' },
    { name: 'Organic Coffee Beans', description: 'Premium arabica from mountain farms', price: 19.99, category: 'Food', stock: 200, image: 'product3.jpg' },
    { name: 'Yoga Mat Premium', description: 'Non-slip eco-friendly exercise mat', price: 49.99, category: 'Sports', stock: 75, image: 'product4.jpg' },
    { name: '4K Webcam', description: 'Professional quality for streaming and meetings', price: 149.99, category: 'Electronics', stock: 45, image: 'product5.jpg' },
    { name: 'Portable SSD 1TB', description: 'Fast and reliable external storage', price: 129.99, category: 'Electronics', stock: 60, image: 'product6.jpg' }
  ];

  db.all("SELECT COUNT(*) as count FROM products", (err, rows) => {
    if (!err && rows[0].count === 0) {
      sampleProducts.forEach(product => {
        db.run(`
          INSERT INTO products (name, description, price, category, stock, image)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [product.name, product.description, product.price, product.category, product.stock, product.image]);
      });
    }
  });

  console.log('Database initialized successfully');
});

db.close();
