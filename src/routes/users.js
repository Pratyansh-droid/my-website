const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../../database/connection');

// Register
router.post('/register', (req, res) => {
  const { username, email, password, fullName } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.run(
    'INSERT INTO users (username, email, password, fullName) VALUES (?, ?, ?, ?)',
    [username, email, hashedPassword, fullName || username],
    function (err) {
      if (err) {
        return res.status(400).json({ error: 'Username or email already exists' });
      }
      req.session.userId = this.lastID;
      req.session.username = username;
      res.status(201).json({ message: 'User registered successfully', userId: this.lastID });
    }
  );
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Missing username or password' });
  }

  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    req.session.userId = user.id;
    req.session.username = user.username;
    req.session.isAdmin = user.isAdmin;
    res.json({ message: 'Login successful', userId: user.id, isAdmin: user.isAdmin });
  });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Logout successful' });
  });
});

// Get current user
router.get('/profile', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  db.get('SELECT id, username, email, fullName, address, phone FROM users WHERE id = ?', [req.session.userId], (err, user) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(user);
  });
});

// Update profile
router.put('/profile', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { fullName, address, phone } = req.body;

  db.run(
    'UPDATE users SET fullName = ?, address = ?, phone = ? WHERE id = ?',
    [fullName, address, phone, req.session.userId],
    (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Profile updated successfully' });
    }
  );
});

// Add review
router.post('/reviews', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Not authenticated' });
  }

  const { productId, rating, comment } = req.body;

  if (!productId || !rating || rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Invalid rating' });
  }

  db.run(
    'INSERT INTO reviews (productId, userId, rating, comment) VALUES (?, ?, ?, ?)',
    [productId, req.session.userId, rating, comment || ''],
    (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ message: 'Review added successfully' });
    }
  );
});

module.exports = router;
