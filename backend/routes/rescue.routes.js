// ========================================
// RESCUE ROUTES
// ========================================
const express = require('express');
const router = express.Router();
const { getAllRescues, getRescue, createRescue, updateRescue, assignRescue, acceptRescue, completeRescue } = require('../controllers/rescue.controller');
const { authMiddleware, optionalAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');

router.get('/', authMiddleware, getAllRescues);
router.get('/:id', authMiddleware, getRescue);
router.post('/', optionalAuth, createRescue);
router.put('/:id', authMiddleware, authorize('admin','employee'), updateRescue);
router.put('/:id/assign', authMiddleware, authorize('admin','employee'), assignRescue);
router.put('/:id/accept', authMiddleware, authorize('volunteer'), acceptRescue);
router.put('/:id/complete', authMiddleware, authorize('volunteer','admin'), completeRescue);

module.exports = router;
