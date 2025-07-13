const db = require('../config/db'); // Database connection

const Verification = {
  createVerificationCode: (bookId, verificationCode) => {
    return new Promise((resolve, reject) => {
      const query = `
        UPDATE exchange_requests 
        SET verification_code = ? 
        WHERE id = ?
      `;
      db.query(query, [verificationCode, bookId], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  },

  getVerificationCode: (bookId) => {
    return new Promise((resolve, reject) => {
      const query = `
        SELECT verification_code 
        FROM exchange_requests 
        WHERE id = ?
      `;
      db.query(query, [bookId], (err, result) => {
        if (err) return reject(err);
        resolve(result[0]?.verification_code || null);
      });
    });
  },

  clearVerificationCode: (bookId) => {
    return new Promise((resolve, reject) => {
      const query = `
        UPDATE exchange_requests 
        SET verification_code = NULL 
        WHERE id = ?
      `;
      db.query(query, [bookId], (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  },
};

module.exports = Verification;
