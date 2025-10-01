const User = require('../models/User');
const bcrypt = require('bcryptjs');

const roles = [
  'admin',
  'dataCollection',
  'pending',
  'received',
  'buffPrep',
  'buffing',
  'rubberApp',
  'cureFinal'
];

exports.registerDefaultUsers = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash('1234', 10);
    const results = [];

    for (const role of roles) {
      const username = role;

      // Check if user already exists to avoid duplicates
      const existingUser = await User.findOne({ username });
      if (!existingUser) {
        const newUser = await User.create({
          username,
          password: hashedPassword,
          role
        });
        results.push({ role, status: 'created' });
      } else {
        results.push({ role, status: 'already exists' });
      }
    }

    res.status(201).json({ message: 'Users processed for all roles', results });
  } catch (err) {
    console.error('Error registering default users:', err);
    res.status(500).json({ message: 'Error registering users', error: err.message });
  }
};
