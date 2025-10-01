const bcrypt = require('bcryptjs');
const User = require('../models/User');

const registerUser = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const normalizedUsername = username.trim().toLowerCase();
    const normalizedRole = role.trim().toLowerCase();

    const existingUser = await User.findOne({ 
      username: normalizedUsername, 
      role: normalizedRole 
    });

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username: normalizedUsername,
      password: hashedPassword,
      role: normalizedRole,
      image: req.file ? req.file.path : null, // ← save image path if uploaded
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully', user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};
