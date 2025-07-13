const cron = require('node-cron');
const { updateExpiredRequests } = require('./models/exchangelist');
const startCronJob = () => {
  cron.schedule('0 0 * * *', () => {
    updateExpiredRequests((err, results) => {
      if (err) {
        console.log('Error updating expired requests:', err);
      } else {
        console.log('Expired requests successfully updated.');
      }
    });
  });
};
module.exports = startCronJob; 