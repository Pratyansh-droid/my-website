const express = require('express');
const router = express.Router();
const db = require('../../database/connection');

// Middleware to check if user is admin
const isAdmin = (req, res, next) => {
  if (!req.session.isAdmin) {
    return res.status(403).json({ error: 'Not authorized' });
  }
  next();
};

// Get all orders
router.get('/orders', isAdmin, (req, res) => {
  db.all('SELECT * FROM orders ORDER BY createdAt DESC', (err, orders) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(orders);
  });
});

// Get all products for management
router.get('/products', isAdmin, (req, res) => {
  db.all('SELECT * FROM products ORDER BY createdAt DESC', (err, products) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(products);
  });
});

// Add new product
router.post('/products', isAdmin, (req, res) => {
  const { name, description, price, category, stock, image } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.run(
    'INSERT INTO products (name, description, price, category, stock, image) VALUES (?, ?, ?, ?, ?, ?)',
    [name, description, price, category, stock || 0, image || 'default.jpg'],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ message: 'Product added successfully', productId: this.lastID });
    }
  );
});

// Update product
router.put('/products/:id', isAdmin, (req, res) => {
  const { name, description, price, category, stock, image } = req.body;

  db.run(
    'UPDATE products SET name = ?, description = ?, price = ?, category = ?, stock = ?, image = ? WHERE id = ?',
    [name, description, price, category, stock, image, req.params.id],
    (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Product updated successfully' });
    }
  );
});

// Delete product
router.delete('/products/:id', isAdmin, (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], (err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Product deleted successfully' });
  });
});

// Get dashboard statistics
router.get('/stats', isAdmin, (req, res) => {
  Promise.all([
    new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
        if (err) reject(err);
        resolve(row.count);
      });
    }),
    new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
        if (err) reject(err);
        resolve(row.count);
      });
    }),
    new Promise((resolve, reject) => {
      db.get('SELECT SUM(totalAmount) as total FROM orders', (err, row) => {
        if (err) reject(err);
        resolve(row.total || 0);
      });
    }),
    new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) as count FROM orders', (err, row) => {
        if (err) reject(err);
        resolve(row.count);
      });
    })
  ])
    .then(([products, users, revenue, orders]) => {
      res.json({ products, users, revenue, orders });
    })
    .catch(err => res.status(500).json({ error: err.message }));
});

module.exports = router;
