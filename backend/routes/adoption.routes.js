// ========================================
// ADOPTION ROUTES
// ========================================
const express = require('express');
const router = express.Router();
const { getAllAdoptions, getAdoption, createAdoption, reviewAdoption, getMyAdoptions, withdrawAdoption } = require('../controllers/adoption.controller');
const { authMiddleware } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');

router.get('/my', authMiddleware, getMyAdoptions);
router.get('/', authMiddleware, authorize('admin','employee'), getAllAdoptions);
router.get('/:id', authMiddleware, getAdoption);
router.post('/', authMiddleware, createAdoption);
router.put('/:id/review', authMiddleware, authorize('admin','employee'), reviewAdoption);
router.put('/:id/withdraw', authMiddleware, withdrawAdoption);

module.exports = router;
