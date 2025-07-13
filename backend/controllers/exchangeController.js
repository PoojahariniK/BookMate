const ExchangeRequest = require('../models/exchangeModel');

const createExchangeRequest = (req, res) => {
  const {
    bookNameToExchange,
    authorOfBookToExchange,
    name,
    username,
    email,
    req_to_email,
    streetAddress,
    city,
    state,
    country,
  } = req.body;

  if (
    !bookNameToExchange ||
    !authorOfBookToExchange ||
    !name ||
    !username ||
    !email ||
    !req_to_email ||
    !streetAddress ||
    !city ||
    !state ||
    !country
  ) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Insert into the database
  ExchangeRequest.create(
    {
      bookNameToExchange,
      authorOfBookToExchange,
      name,
      username,
      email,
      req_to_email,
      streetAddress,
      city,
      state,
      country,
    },
    (err, result) => {
      if (err) {
        console.error('Error inserting exchange request:', err);
        return res.status(500).json({ error: 'Database error.' });
      }

      res.status(200).json({ message: 'Exchange request created successfully.' });
    }
  );
};

const nodemailer = require('nodemailer');

const sendEmail = async (req, res) => {
  const { to, from, subject, message } = req.body;

  // Validate email input
  if (!to || !from || !subject || !message) {
    return res.status(400).json({ error: 'All fields (to, from, subject, message) are required.' });
  }

  // Configure Nodemailer transport
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'poojaharini07@gmail.com', // Replace with your email
      pass: 'zykn ozxy mpui uuue', // Replace with your email/app password
    },
  });

  // Define mail options
  const mailOptions = {
    from: from, // Sender's email address
    to: to,     // Recipient's email address
    subject: subject,
    text: message,
  };

  try {
    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent:', info.response);

    res.status(200).json({ message: 'Email sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ error: 'Failed to send email.' });
  }
};


module.exports = { createExchangeRequest, sendEmail };

