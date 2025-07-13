const exchangelistModel = require('../models/exchangelist');
const nodemailer = require('nodemailer');

const getRequests = (req, res) => {
  exchangelistModel.getRequests((err, results) => {
    if (err) {
      console.error('Error fetching requests:', err);
      return res.status(500).json({ message: 'Error fetching exchange requests.' });
    }

    res.status(200).json(results);
  });
};

const updateRequestStatus = (req, res) => {
  const { id, status } = req.body;

  exchangelistModel.updateRequestStatus(id, status, (err, results) => {
    if (err) {
      console.error('Error updating request status:', err);
      return res.status(500).json({ message: 'Error updating request status.' });
    }

    res.status(200).json({ message: 'Request status updated.', results });
  });
};

const updateCurrentStatus = (req, res) => {
  const { id, currentstatus } = req.body;

  exchangelistModel.updateCurrentStatus(id, currentstatus, (err, results) => {
    if (err) {
      console.error('Error updating current status:', err);
      return res.status(500).json({ message: 'Error updating current status.' });
    }

    res.status(200).json({ message: 'Current status updated.', results });
  });
};

const sendEmail = async (req, res) => {
  const { to, from, subject, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'poojaharini07@gmail.com', 
      pass: 'zykn ozxy mpui uuue', 
    },
  });

  const mailOptions = {
    from: from,
    to: to,
    subject: subject,
    text: message,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.response);
    res.status(200).json({ message: 'Email sent successfully.' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email.' });
  }
};

module.exports = {
  getRequests,
  updateRequestStatus,
  updateCurrentStatus, 
  sendEmail,
};
