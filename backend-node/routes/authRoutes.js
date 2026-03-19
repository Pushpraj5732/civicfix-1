const express = require('express');
const router = express.Router();
const { signup, login, googleAuth, logout } = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.post('/google', googleAuth);
router.post('/logout', logout);

module.exports = router;
