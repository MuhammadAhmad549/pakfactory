const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Get all users (excluding passwords)
router.get('/', async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users', error: error.message });
  }
});

// Add a new user
// router.post('/', async (req, res) => {
//   const { username, password, role } = req.body;

//   try {
//    const { username, password, role } = req.body;
// const existingUser = await User.findOne({ username, role });
// const newUser = new User({ username, password: hashedPassword, role });


//     await newUser.save();
//     res.status(201).json({ message: 'User created successfully', user: newUser });
//   } catch (error) {
//     res.status(500).json({ message: 'Error creating user', error: error.message });
//   }
// });




 

router.post('/', async (req, res) => {
  const { username, password, role } = req.body;

  // Input validation
  if (!username || !password || !role) {
    return res.status(400).json({ message: 'All fields (username, password, role) are required' });
  }

  try {
    // Check if user already exists with the same username and role
    const existingUser = await User.findOne({ username, role });
    if (existingUser) {
      return res.status(409).json({ message: 'User with this username and role already exists' });
    }

    // Hash the password before saving
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = new User({ username, password: hashedPassword, role });
    await newUser.save();

    // Respond with success (avoid sending back password, even hashed)
    const { password: _, ...userWithoutPassword } = newUser._doc; // Omit password
    res.status(201).json({ 
      message: 'User created successfully', 
      user: userWithoutPassword 
    });
  } catch (error) {
    console.error(error); // Log error for debugging
    res.status(500).json({ 
      message: 'Error creating user', 
      error: error.message 
    });
  }
});
// Delete a user
router.delete('/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user', error: error.message });
  }
});

module.exports = router;
