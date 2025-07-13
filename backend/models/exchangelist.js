const db = require('../config/db');

module.exports = {
  // Get requests with valid "accepted_at" or NULL
  getRequests: (callback) => {
    const query = `
      SELECT * FROM exchange_requests
      WHERE accepted_at >= NOW() - INTERVAL 10 DAY OR accepted_at IS NULL
    `;
    db.query(query, (err, results) => {
      if (err) {
        console.error('Error executing query:', err);
        return callback(err);
      }
      callback(null, results);
    });
  },

  // Function to automatically update the current status to "canceled" for requests where accepted_at > 10 days ago
  updateExpiredRequests: (callback) => {
    const query = `
      UPDATE exchange_requests
      SET currentstatus = 'canceled'
      WHERE accepted_at < NOW() - INTERVAL 10 DAY AND currentstatus != 'canceled'
    `;
    db.query(query, (err, results) => {
      if (err) {
        console.error('Error executing updateExpiredRequests query:', err);
        return callback(err);
      }
      console.log('Expired requests updated:', results);
      callback(null, results);
    });
  },

  // Update the request status (and accepted_at if accepted)
  updateRequestStatus: (id, status, callback) => {
    console.log('Updating request status for ID:', id, 'with status:', status);

    // Check if the status is "Accepted"
    let acceptedAtQueryPart = '';
    if (status === 'Accepted') {
      acceptedAtQueryPart = ', accepted_at = NOW()'; // Set accepted_at timestamp when status is "Accepted"
    }

    const query = `
      UPDATE exchange_requests 
      SET status = ?, currentstatus = ? ${acceptedAtQueryPart} 
      WHERE id = ?
    `;

    db.query(query, [status, status, id], (err, results) => {
      if (err) {
        console.error('Error executing updateRequestStatus query:', err);
      } else {
        console.log('Update results:', results);
      }
      callback(null, results);
    });
  },

  // Update current status based on external condition (e.g., for manual updates)
  updateCurrentStatus: (id, currentstatus, callback) => {
    console.log('Updating currentstatus for ID:', id, 'with currentstatus:', currentstatus);
    const query = 'UPDATE exchange_requests SET currentstatus = ? WHERE id = ?';
    db.query(query, [currentstatus, id], (err, results) => {
      if (err) {
        console.error('Error executing updateCurrentStatus query:', err);
      } else {
        console.log('Update results:', results);
      }
      callback(null, results);
    });
  }
};
