const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Role = require('../models/Role'); // ✅ Required for getAllRoles

// REGISTER CONTROLLER
const registerUser = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const normalizedUsername = username.trim().toLowerCase();
    const normalizedRole = role.trim().toLowerCase();

    const existingUser = await User.findOne({ username: normalizedUsername, role: normalizedRole });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username: normalizedUsername,
      password: hashedPassword,
      role: normalizedRole,
      image: req.file ? req.file.path : null,
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully', user: newUser });
  } catch (error) {
    console.error('Register Error:', error);
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};

// LOGIN CONTROLLER
const loginUser = async (req, res) => {
  const { username, password, role } = req.body;

  try {
    const normalizedRole = role.toLowerCase();

    const user = await User.findOne({ username, role: normalizedRole });
    if (!user)
      return res.status(400).json({ message: 'User not found with given username/role' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid password' });

    res.status(200).json({ message: 'Login successful', user });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};


// GET ALL ROLES CONTROLLER
const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find({});
    res.json({ roles });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch roles', error: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // exclude password
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getAllRoles,
  getAllUsers,
};
