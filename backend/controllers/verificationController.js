const Verification = require('../models/verificationModel');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

// Configure email transporter
const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: 'poojaharini07@gmail.com',
    pass: 'zykn ozxy mpui uuue',
  },
});

const VerificationController = {
  sendVerificationCode: async (req, res) => {
    const { bookId, reqToEmail } = req.body;

    try {
      const verificationCode = crypto.randomInt(100000, 999999).toString(); // Generate 6-digit code
      await Verification.createVerificationCode(bookId, verificationCode);

      await transporter.sendMail({
        to: reqToEmail,
        subject: 'Your Book Verification Code',
        text: `Your verification code for book ID ${bookId} is ${verificationCode}.`,
      });

      res.status(200).json({ message: 'Verification code sent successfully.' });
    } catch (error) {
      console.error('Error sending verification code:', error);
      res.status(500).json({ error: 'Failed to send verification code.' });
    }
  },
  verifyCode: async (req, res) => {
    const { bookId, code } = req.body;

    try {
      const storedCode = await Verification.getVerificationCode(bookId);

      if (!storedCode) {
        return res.status(404).json({ error: 'No verification code found.' });
      }

      if (storedCode === code) {
        // Code matches
        await Verification.clearVerificationCode(bookId);
        return res.status(200).json({ message: 'Verification successful.' });
      }

      res.status(400).json({ error: 'Invalid verification code.' });
    } catch (error) {
      console.error('Error verifying code:', error);
      res.status(500).json({ error: 'Failed to verify code.' });
    }
  },
};

module.exports = VerificationController;
