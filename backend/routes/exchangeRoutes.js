const express = require('express');
const router = express.Router();
const { createExchangeRequest,sendEmail } = require('../controllers/exchangeController');

// Define POST route to handle exchange requests
router.post('/', createExchangeRequest);
router.post('/send-email', sendEmail);
module.exports = router;
