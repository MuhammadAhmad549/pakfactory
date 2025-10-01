require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require ('path');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const roleRoutes = require('./routes/roleRoutes');
const registerRoute = require('./routes/register');
const tyreRoutes = require('./routes/tyreRoutes');

const app = express();

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://Tyres:ma569ue168@cluster0.ctpbw52.mongodb.net/Tyres';

// 🔧 Middleware
app.use(cors());
app.use(express.json());

// 📦 Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/register', registerRoute);
// app.js or server.js
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/tyres', tyreRoutes);




// ✅ Safe URL Logging: Mask password in MongoDB URI
function maskMongoURI(uri) {
  return uri.replace(/:(\/\/[^:]+):([^@]+)@/, '://$1:*****@');
}

// 🔌 Connect to MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    console.log('📊 DB Connection (password hidden):', maskMongoURI(MONGO_URI)); // ← Safe print

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });

