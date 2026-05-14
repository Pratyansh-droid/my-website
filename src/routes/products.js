const express = require('express');
const router = express.Router();
const db = require('../../database/connection');

// Get all products
router.get('/', (req, res) => {
  const category = req.query.category;
  let query = 'SELECT * FROM products WHERE stock > 0';
  const params = [];

  if (category && category !== 'all') {
    query += ' AND category = ?';
    params.push(category);
  }

  query += ' ORDER BY createdAt DESC LIMIT 50';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

// Get product by ID with reviews
router.get('/:id', (req, res) => {
  const productId = req.params.id;

  db.get('SELECT * FROM products WHERE id = ?', [productId], (err, product) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    // Get reviews for this product
    db.all(`
      SELECT r.*, u.fullName FROM reviews r
      JOIN users u ON r.userId = u.id
      WHERE r.productId = ?
      ORDER BY r.createdAt DESC
    `, [productId], (err, reviews) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ ...product, reviews: reviews || [] });
    });
  });
});

// Get product categories
router.get('/categories/list', (req, res) => {
  db.all('SELECT DISTINCT category FROM products ORDER BY category', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows.map(r => r.category));
  });
});

module.exports = router;
