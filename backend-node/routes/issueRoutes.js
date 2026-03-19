const express = require('express');
const router = express.Router();
const { getAllIssues, getIssueById, createIssue, updateIssue, deleteIssue } = require('../controllers/issueController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/', getAllIssues);
router.get('/:issueId', getIssueById);
router.post('/', protect, createIssue);
router.patch('/:issueId', protect, updateIssue);
router.delete('/:issueId', protect, deleteIssue);

module.exports = router;
