const express = require('express');
const router = express.Router();
const { getStats, getLeaderboards, castVote, getNotifications, getHeatmapData, getHomeData } = require('../controllers/otherController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/stats', getStats);
router.get('/leaderboards', getLeaderboards);
router.post('/votes', protect, castVote);
router.get('/notifications', protect, getNotifications);
router.get('/heatmap', getHeatmapData);
router.get('/home', getHomeData);

module.exports = router;
