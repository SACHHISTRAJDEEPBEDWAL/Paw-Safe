const express = require('express');
const router = express.Router();
const { 
  createDonation, 
  createRazorpayOrder, 
  verifyRazorpayPayment, 
  getAllDonations, 
  getMyDonations, 
  getDonationStats 
} = require('../controllers/donation.controller');
const { authMiddleware, optionalAuth } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/authorize.middleware');

// Public/Visitor Donation routes
router.post('/', optionalAuth, createDonation);
router.post('/razorpay/order', optionalAuth, createRazorpayOrder);
router.post('/razorpay/verify', optionalAuth, verifyRazorpayPayment);

// Restricted donation management
router.get('/my', authMiddleware, getMyDonations);
router.get('/stats', authMiddleware, authorize('admin'), getDonationStats);
router.get('/', authMiddleware, authorize('admin'), getAllDonations);

module.exports = router;
