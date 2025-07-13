const express = require('express');
const VerificationController = require('../controllers/verificationController');

const router = express.Router();

router.post('/send-code', VerificationController.sendVerificationCode);
router.post('/verify-code', VerificationController.verifyCode);

module.exports = router;
