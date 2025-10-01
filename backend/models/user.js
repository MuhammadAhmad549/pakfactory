
const mongoose= require('mongoose');


const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, required: true },
  image: { type: String },
});

// Enforce unique (username + role)
userSchema.index({ username: 1, role: 1 }, { unique: true });

module.exports = mongoose.model('User', userSchema);
