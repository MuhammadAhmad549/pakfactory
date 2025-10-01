const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const existingUser = await User.findOne({ username: 'ahmad' });
    if (existingUser) {
      console.log('🚫 User already exists');
      process.exit();
    }

    const user = new User({
      username: 'ahmad',
      password: '1234', // Will be hashed automatically
      role: 'Admin',
    });

    await user.save();
    console.log('✅ User "ahmad" created');
    process.exit();
  })
  .catch(err => {
    console.error('❌ Error connecting to DB:', err.message);
    process.exit(1);
  });
