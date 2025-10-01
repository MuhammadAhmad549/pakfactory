require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tyresfactory')
  .then(async () => {
    const existingUser = await User.findOne({ email: 'admin@example.com' });
    if (existingUser) {
      console.log('🚫 User already exists');
      process.exit();
    }

    const user = new User({
      email: 'admin@example.com',
      password: '1234', // will be hashed automatically
      role: 'admin',
    });

    await user.save();
    console.log('✅ User created successfully');
    process.exit();
  })
  .catch(err => {
    console.error('❌ DB Error:', err.message);
    process.exit(1);
  });
