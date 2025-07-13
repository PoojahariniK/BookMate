const express = require("express");
const router = express.Router();
const Book = require("../models/bookModel");

router.post("/", (req, res) => {
  const {
    email,
    username,
    bookcover,
    bookname,
    authorname,
    genre,
    description,
    count,
    location,
  } = req.body;

  if (!bookcover || !bookname || !authorname || !genre || !description || !count || !location) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newBook = {
    email,
    username,
    bookcover,
    bookname,
    authorname,
    genre,
    description,
    count,
    location,
  };

  Book.addBook(newBook, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ error: "Database error" });
    }
    return res.status(200).json({ message: "Book added successfully", bookData: result });
  });
});

module.exports = router;
