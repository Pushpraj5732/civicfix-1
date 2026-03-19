const { Issue, User, Authority, Vote, Sequelize } = require('../models');

// GET /api/issues
const getAllIssues = async (req, res) => {
  try {
    const { category, status, priority } = req.query;
    let whereClause = {};

    if (category) whereClause.category = category;
    if (status !== undefined) whereClause.status = status;
    if (priority !== undefined) whereClause.priority = priority;

    const issues = await Issue.findAll({
      where: whereClause,
      include: [
        { model: User, as: 'user', attributes: ['id', 'name'] },
        { model: Authority, as: 'authority', attributes: ['id', 'name'] }
      ],
      order: [['created_at', 'DESC']]
    });

    // Add vote count for each issue manually if aggregation is complex
    for (let issue of issues) {
      const voteCount = await Vote.count({ where: { issue_id: issue.id } });
      issue.setDataValue('vote_count', voteCount);
    }

    res.json(issues);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// GET /api/issues/:issueId
const getIssueById = async (req, res) => {
  try {
    const issue = await Issue.findByPk(req.params.issueId, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'name'] },
        { model: Authority, as: 'authority', attributes: ['id', 'name'] }
      ]
    });

    if (!issue) {
      return res.status(404).json({ detail: "Issue not found" });
    }

    const voteCount = await Vote.count({ where: { issue_id: issue.id } });
    issue.setDataValue('vote_count', voteCount);

    res.json(issue);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// POST /api/issues
const createIssue = async (req, res) => {
  try {
    const { title, description, category, priority, location, authority_id } = req.body;

    const newIssue = await Issue.create({
      user_id: req.user.id,
      authority_id: authority_id || req.user.id, // In a real app, logic to find nearest authority
      title,
      description,
      category,
      priority: priority || 1,
      location,
      status: 0
    });

    res.status(201).json(newIssue);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// PATCH /api/issues/:issueId
const updateIssue = async (req, res) => {
  try {
    const { status, title, description } = req.body;
    const issue = await Issue.findByPk(req.params.issueId);

    if (!issue) {
      return res.status(404).json({ detail: "Issue not found" });
    }

    // Usually add checks if req.user.id == issue.user_id or auth role
    if (status !== undefined) issue.status = status;
    if (title) issue.title = title;
    if (description) issue.description = description;

    await issue.save();
    res.json(issue);
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

// DELETE /api/issues/:issueId
const deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findByPk(req.params.issueId);

    if (!issue) {
      return res.status(404).json({ detail: "Issue not found" });
    }

    await issue.destroy();
    res.json({ message: "Issue deleted successfully" });
  } catch (error) {
    res.status(500).json({ detail: error.message });
  }
};

module.exports = {
  getAllIssues,
  getIssueById,
  createIssue,
  updateIssue,
  deleteIssue
};
