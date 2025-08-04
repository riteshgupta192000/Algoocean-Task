const express = require('express');
const router = express.Router();

let latestUser = null; 

router.post('/', (req, res) => {
  const { firstName, lastName, dob } = req.body;

  if (!firstName || !lastName || !dob) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  latestUser = { firstName, lastName, dob };
  res.status(201).json({ message: 'User saved successfully' });
});

router.get('/', (req, res) => {
  if (!latestUser) {
    return res.status(404).json({ message: 'No user found' });
  }

  res.json(latestUser);
});

module.exports = router;
