const db = require('../config/db');
const findUserByEmail = (email, callback) => {
  const query = 'SELECT * FROM user_detail WHERE email = ?';
  db.query(query, [email], (err, result) => {
    if (err) {
      callback(err, null);
    } else {
      callback(null, result[0]);
    }
  });
};

module.exports = {
  findUserByEmail,
};
