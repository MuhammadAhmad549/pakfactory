const express = require('express');
const router = express.Router();
const { registerUser } = require('../controller/authController');

router.post('/', registerUser); // This will now be available at /api/register

module.exports = router;
