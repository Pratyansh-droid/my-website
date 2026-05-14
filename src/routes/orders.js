const express = require('express');
const router = express.Router();
const db = require('../../database/connection');

// Get user's orders
router.get('/', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  db.all(`
    SELECT o.*, GROUP_CONCAT(oi.productId) as productIds
    FROM orders o
    LEFT JOIN orderItems oi ON o.id = oi.orderId
    WHERE o.userId = ?
    GROUP BY o.id
    ORDER BY o.createdAt DESC
  `, [req.session.userId], (err, orders) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(orders);
  });
});

// Get order details
router.get('/:orderId', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const orderId = req.params.orderId;

  db.get('SELECT * FROM orders WHERE id = ? AND userId = ?', [orderId, req.session.userId], (err, order) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    db.all('SELECT * FROM orderItems WHERE orderId = ?', [orderId], (err, items) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ ...order, items });
    });
  });
});

// Create order
router.post('/', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { items, totalAmount, shippingAddress } = req.body;

  if (!items || items.length === 0 || !totalAmount) {
    return res.status(400).json({ error: 'Invalid order data' });
  }

  db.run(
    'INSERT INTO orders (userId, totalAmount, shippingAddress) VALUES (?, ?, ?)',
    [req.session.userId, totalAmount, shippingAddress],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const orderId = this.lastID;

      // Insert order items
      let completed = 0;
      items.forEach(item => {
        db.run(
          'INSERT INTO orderItems (orderId, productId, quantity, price) VALUES (?, ?, ?, ?)',
          [orderId, item.productId, item.quantity, item.price],
          (err) => {
            if (err) console.error(err);
            completed++;
            if (completed === items.length) {
              res.status(201).json({ message: 'Order created successfully', orderId });
            }
          }
        );
      });
    }
  );
});

// Update order status (admin only)
router.put('/:orderId', (req, res) => {
  if (!req.session.isAdmin) {
    return res.status(403).json({ error: 'Not authorized' });
  }

  const { status } = req.body;
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  db.run(
    'UPDATE orders SET status = ? WHERE id = ?',
    [status, req.params.orderId],
    (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Order updated successfully' });
    }
  );
});

module.exports = router;
