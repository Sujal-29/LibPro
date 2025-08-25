const express = require('express');
const router = express.Router();
const pool = require('../config/db');



// Create a new user
router.post('/users', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const newUser = await pool.query(
      'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *',
      [username, email, password]
    );
    res.json(newUser.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await pool.query('SELECT * FROM users');
    res.json(users.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Create a new book
router.post('/books', async (req, res) => {
  const { title, author, publication_year, user_id } = req.body;
  try {
    const newBook = await pool.query(
      'INSERT INTO books (title, author, publication_year, user_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, author, publication_year, user_id]
    );
    res.json(newBook.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get all books
router.get('/books', async (req, res) => {
  try {
    const books = await pool.query('SELECT * FROM books');
    res.json(books.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
