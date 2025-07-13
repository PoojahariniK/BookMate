const db = require('../config/db'); 
const ExchangeRequest = {
  create: (data, callback) => {
    const query = `
      INSERT INTO exchange_requests (
        bookNameToExchange,
        authorOfBookToExchange,
        name,
        username,
        email,
        req_to_email,
        streetAddress,
        city,
        state,
        country
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,? )
    `;

    const values = [
      data.bookNameToExchange,
      data.authorOfBookToExchange,
      data.name,
      data.username,
      data.email,
      data.req_to_email,
      data.streetAddress,
      data.city,
      data.state,
      data.country,
    ];

    db.query(query, values, callback);
  },
};

module.exports = ExchangeRequest;
