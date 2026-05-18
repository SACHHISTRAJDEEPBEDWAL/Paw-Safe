const express = require('express');
const router = express.Router();
const { submitContent, getPendingContent, updateContentStatus, getApprovedContent } = require('../controllers/content.controller');
const { authMiddleware, optionalAuth } = require('../middleware/auth.middleware');

router.post('/', optionalAuth, submitContent);
router.get('/pending', authMiddleware, getPendingContent);
router.put('/:id/status', authMiddleware, updateContentStatus);
router.get('/approved/:topic', getApprovedContent);

module.exports = router;
