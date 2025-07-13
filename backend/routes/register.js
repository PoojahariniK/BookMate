const express = require('express');
const router = express.Router();
const User = require('../models/User');

router.post('/', (req, res) => {
  const { username, email, password} = req.body;

  User.checkEmail(email, (err, result) => {
    if (err) {
      console.error('Error checking email:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }

    if (result.length > 0) {
      return res.status(400).json({ error: 'Email already exists' });
    }
  User.checkUsername(username,(err,result)=>{
    if(err){
      console.error('Error checking username:', err);
      return res.status(500).json({ error: 'Internal server error' });
    }
    if(result.length>0){
      return res.status(400).json({ error: 'Username already exists' });
    }

    const userData = { username, email, password };
    User.createUser(userData, (err) => {
      if (err) {
        console.error('Error inserting user:', err);
        return res.status(500).json({ error: 'Internal server error' });
      }

      res.status(200).json({ message: 'User registered successfully' });
    });
  });
});
});

module.exports = router;
