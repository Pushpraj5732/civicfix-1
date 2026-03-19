const { Vote, Issue, User, Notification, Authority, Sequelize } = require('../models');

// GET /api/stats
const getStats = async (req, res) => {
  try {
    const totalIssues = await Issue.count();
    const resolvedIssues = await Issue.count({ where: { status: 2 } });
    const inProgressIssues = await Issue.count({ where: { status: 1 } });
    const totalUsers = await User.count();

    res.json({
      total_issues: totalIssues,
      resolved_issues: resolvedIssues,
      in_progress_issues: inProgressIssues,
      total_users: totalUsers,
    });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// GET /api/leaderboards
const getLeaderboards = async (req, res) => {
  try {
    // A simplified leaderboard endpoint
    const users = await User.findAll({
      attributes: ['id', 'name', 'district'],
      limit: 10
    });
    // Normally you'd aggregate based on Issue resolution or votes
    res.json({ users });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// POST /api/votes
const castVote = async (req, res) => {
  try {
    const { issue_id } = req.body;
    const existingVote = await Vote.findOne({
      where: { user_id: req.user.id, issue_id }
    });

    if (existingVote) {
      await existingVote.destroy();
      return res.json({ message: "Vote removed" });
    }

    await Vote.create({ user_id: req.user.id, issue_id });
    res.status(201).json({ message: "Vote added" });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// GET /api/notifications
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']]
    });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// GET /api/heatmap
const getHeatmapData = async (req, res) => {
  try {
    const issues = await Issue.findAll({
      attributes: ['id', 'title', 'category', 'location', 'status', 'priority'],
      order: [['created_at', 'DESC']]
    });
    res.json(issues);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// GET /api/home
const getHomeData = async (req, res) => {
  try {
    const recentIssues = await Issue.findAll({
      limit: 5,
      order: [['created_at', 'DESC']],
      include: [{ model: User, as: 'user', attributes: ['name'] }]
    });

    const stats = {
      total_issues: await Issue.count(),
      resolved_issues: await Issue.count({ where: { status: 2 } }),
      active_users: await User.count()
    };

    res.json({
      recent_issues: recentIssues,
      stats: stats
    });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

module.exports = {
  getStats,
  getLeaderboards,
  castVote,
  getNotifications,
  getHeatmapData,
  getHomeData
};
