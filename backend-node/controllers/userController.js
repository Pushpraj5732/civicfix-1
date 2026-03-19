const { User, Issue, Authority } = require('../models');

// GET /api/user/me
const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });
    if (!user) {
      return res.status(404).json({ detail: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// PATCH /api/user/me
const updateMe = async (req, res) => {
  try {
    const { name, phone, district } = req.body;
    const user = await User.findByPk(req.user.id);
    
    if (!user) {
      return res.status(404).json({ detail: "User not found" });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (district) user.district = district;

    await user.save();
    
    const updatedUser = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// GET /api/user/issues/:userId
const getUserIssues = async (req, res) => {
  try {
    const issues = await Issue.findAll({
      where: { user_id: req.params.userId },
      include: [
        { model: Authority, as: 'authority', attributes: ['id', 'name'] }
      ],
      order: [['created_at', 'DESC']]
    });
    
    res.json(issues);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// GET /api/user/:userId
const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.userId, {
      attributes: { exclude: ['password'] }
    });
    if (!user) {
      return res.status(404).json({ detail: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

module.exports = {
  getMe,
  updateMe,
  getUserIssues,
  getUserById
};
