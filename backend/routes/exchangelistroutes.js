const express = require('express');
const router = express.Router();
const exchangelistController = require('../controllers/exchangelistcontroller');
router.get('/', exchangelistController.getRequests);
router.post('/send-email', exchangelistController.sendEmail);
router.post('/update-status', exchangelistController.updateRequestStatus);
router.post('/updatecurrentstatus',exchangelistController.updateCurrentStatus);
module.exports = router;
