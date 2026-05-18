const express = require('express');
const router = express.Router();
const { createDonation, getAllDonations, getMyDonations, getDonationStats } = require('../controllers/donation.controller');
const { authMiddleware, optionalAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');

router.post('/', optionalAuth, createDonation);
router.get('/my', authMiddleware, getMyDonations);
router.get('/stats', authMiddleware, authorize('admin'), getDonationStats);
router.get('/', authMiddleware, authorize('admin'), getAllDonations);

module.exports = router;
