const express = require('express');
const router = express.Router();
const { getMe, updateMe, getUserIssues, getUserById } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/me', protect, getMe);
router.patch('/me', protect, updateMe);
router.get('/issues/:userId', protect, getUserIssues);
router.get('/:userId', protect, getUserById);

module.exports = router;
