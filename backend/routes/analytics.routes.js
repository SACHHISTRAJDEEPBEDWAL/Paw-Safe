const express = require('express');
const router = express.Router();
const { getDashboardStats, getNotifications, markNotificationRead, markAllRead, getPublicStats } = require('../controllers/analytics.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');

router.get('/public-stats', getPublicStats);
router.get('/dashboard', authMiddleware, authorize('admin'), getDashboardStats);
router.get('/notifications', authMiddleware, getNotifications);
router.put('/notifications/:id/read', authMiddleware, markNotificationRead);
router.put('/notifications/read-all', authMiddleware, markAllRead);

module.exports = router;
