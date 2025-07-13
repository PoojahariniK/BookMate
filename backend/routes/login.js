const express = require('express');
const User = require('../models/Login');
const router = express.Router();

router.post('/', (req, res) => {
  console.log("called");
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  User.findUserByEmail(email, (err, user) => {
    console.log('called');
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }

    if (user.password !== password) {
      return res.status(400).json({ error: 'Invalid password' });
    }
    
    console.log("successful");
    // Include user data in the response
    return res.status(200).json({
      message: 'Login successful',
      user: {
        name: user.username,
        email: user.email
      }
    });
  });
});

module.exports = router;
