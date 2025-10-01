// const express = require('express');
// const router = express.Router();

// const { getAllRoles } = require('../controllers/authController'); // adjust path if needed

// router.get('/roles', getAllRoles);
// router.get('/roles', async (req, res) => {
//   try {
//     const roles = await Role.find({});
//     res.json({ roles });
//   } catch (error) {
//     res.status(500).json({ message: 'Failed to fetch roles', error: error.message });
//   }
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const multer = require('multer');
const { registerUser, loginUser, getAllUsers } = require('../controller/authController');

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ storage });

// Now use `upload.single('image')` middleware in /register
router.post('/register', upload.single('image'), registerUser);
router.post('/login', loginUser);
router.get('/users', getAllUsers);

module.exports = router;


