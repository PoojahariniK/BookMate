const db = require('../config/db');

const getBooks = (callback) => {
  const query = 'SELECT * FROM book_info'; 
  db.query(query, (err, result) => {
    if (err) {
      console.error('Error executing query:', err);
      callback(err, null);
    } else {
      console.log('Query executed successfully:');
      callback(null, result); 
    }
  });
};

module.exports = { getBooks };