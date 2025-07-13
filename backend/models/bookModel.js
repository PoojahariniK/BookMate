const db = require("../config/db");

const addBook = (bookData, callback) => {
  const { email,username, bookcover, bookname, authorname, genre, description, count, location } = bookData;
  
  const query = `
    INSERT INTO book_info (email,username, bookcover, bookname, authorname, genre, description, count, location)
    VALUES (?,?, ?, ?, ?, ?, ?, ?, ?)
  `;
  
  db.query(query, [email, username,bookcover, bookname, authorname, genre, description, count, location], (err, result) => {
    if (err) {
      callback(err, null);
    } else {
      callback(null, result);
    }
  });
};

module.exports = {
  addBook,
};
