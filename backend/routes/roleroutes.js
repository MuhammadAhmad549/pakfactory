const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Role = require('../models/Role');
const User = require('../models/User');
const { registerDefaultUsers } = require('../controller/roleController');
// Create Role and Default User
router.post('/', async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: 'Role name is required' });

  const key = name.toLowerCase().replace(/\s+/g, '');

  try {
    const existingRole = await Role.findOne({ key });
    if (existingRole) return res.status(400).json({ message: 'Role already exists' });

    const role = new Role({ name, key });
    await role.save();

    const hashedPassword = await bcrypt.hash('1234', 10);
    const user = new User({ username: key, password: hashedPassword, role: key });
    await user.save();

    res.status(201).json({ message: 'Role and default user created', role });
  } catch (err) {
    res.status(500).json({ message: 'Error creating role', error: err.message });
  }
});
router.post('/create-default-users', registerDefaultUsers);

// Change Password
router.post('/change-password', async (req, res) => {
  const { role, newPassword } = req.body;
  if (!role || !newPassword) return res.status(400).json({ message: 'Role and new password are required' });

  try {
    const user = await User.findOne({ role });
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Update failed', error: err.message });
  }
});

// Delete Role
router.delete('/:key', async (req, res) => {
  const key = req.params.key;
  try {
    await Role.deleteOne({ key });
    await User.deleteOne({ role: key });
    res.json({ message: 'Role and user deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Delete failed', error: err.message });
  }
});

// Get all roles
router.get('/', async (req, res) => {
  try {
    const roles = await Role.find();
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch roles', error: err.message });
  }
});

module.exports = router;



