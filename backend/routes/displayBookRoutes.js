const express = require('express');
const router = express.Router();
const { getBooks } = require('../models/displaymodel'); // Assuming the file is named bookModel.js

// Route to fetch all books
router.get('/', (req, res) => {
  getBooks((err, books) => {
    if (err) {
      console.error('Error retrieving books:', err);
      return res.status(500).json({ message: 'Error retrieving books' });
    }

    if (books.length === 0) {
      console.log('No books found');
      return res.status(404).json({ message: 'No books found' });
    }

    res.status(200).json(books); // Send the books as the response
  });
});

module.exports = router;
