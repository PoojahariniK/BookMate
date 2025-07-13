const db = require('../config/db');

const User = {
  checkEmail: (email, callback) => {
    const query = 'SELECT * FROM user_detail WHERE email = ?';
    db.query(query, [email], (err, result) => {
      callback(err, result);
    });
  },
  checkUsername: (username, callback) => {
    const query = 'select * from user_detail where username=?';
     db.query(query,[username],(err,result)=>{
      callback(err,result);
     });
  },
  createUser: (userData, callback) => {
    const { username, email, password } = userData;
    const query = `
      INSERT INTO user_detail (username, email, password)
      VALUES (?, ?, ?)
    `;
    db.query(query, [username, email, password], (err, result) => {
      callback(err, result);
    });
  }
};

module.exports = User;
