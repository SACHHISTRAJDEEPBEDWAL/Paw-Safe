// ========================================
// DONATION CONTROLLER WITH RAZORPAY INTEGRATION
// ========================================
const { pool } = require('../config/database');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// Initialize Razorpay with fallback test keys
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholderKey',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_placeholderSecret',
});

const createDonation = async (req, res, next) => {
  try {
    const { donor_name, donor_email, donor_phone, amount, payment_method, donation_type, related_pet_id, related_rescue_id, notes, is_recurring, recurring_frequency } = req.body;
    if (!donor_name || !amount || !payment_method) return res.status(400).json({ success: false, error: 'Name, amount, and payment method required.' });
    const donorId = req.user ? req.user.userId : null;
    const [result] = await pool.execute(`INSERT INTO donations (donor_id, donor_name, donor_email, donor_phone, amount, payment_method, donation_type, related_pet_id, related_rescue_id, notes, is_recurring, recurring_frequency, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'completed')`,
      [donorId, donor_name, donor_email||null, donor_phone||null, amount, payment_method, donation_type||'general', related_pet_id||null, related_rescue_id||null, notes||null, is_recurring||false, recurring_frequency||null]);

    // Emit real-time event for admins
    const io = req.app.get('io');
    if (io) {
      io.emit('new_donation', { amount: parseFloat(amount) });
    }

    res.status(201).json({ success: true, message: 'Donation received! Thank you!', data: { id: result.insertId } });
  } catch (error) { next(error); }
};

const createRazorpayOrder = async (req, res, next) => {
  try {
    const { amount } = req.body;
    if (!amount) return res.status(400).json({ success: false, error: 'Amount is required' });

    // Amount is in paisa for Razorpay (1 INR = 100 paisa)
    const options = {
      amount: Math.round(amount * 100), 
      currency: 'INR',
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    res.json({
      success: true,
      data: {
        order_id: order.id,
        amount: order.amount,
        currency: order.currency,
        key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholderKey'
      }
    });
  } catch (error) {
    next(error);
  }
};

const verifyRazorpayPayment = async (req, res, next) => {
  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      donor_name,
      donor_email,
      donor_phone,
      amount,
      donation_type,
      related_pet_id,
      related_rescue_id,
      notes,
      is_recurring,
      recurring_frequency 
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, error: 'Payment details are missing' });
    }

    // Verify signature
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'rzp_test_placeholderSecret');
    hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
    const generated_signature = hmac.digest('hex');

    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ success: false, error: 'Payment verification failed. Invalid signature.' });
    }

    // Save completed donation to database
    const donorId = req.user ? req.user.userId : null;
    const [result] = await pool.execute(
      `INSERT INTO donations (donor_id, donor_name, donor_email, donor_phone, amount, payment_method, donation_type, related_pet_id, related_rescue_id, notes, is_recurring, recurring_frequency, transaction_id, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'completed')`,
      [
        donorId, 
        donor_name || 'Anonymous', 
        donor_email || null, 
        donor_phone || null, 
        amount, 
        'razorpay', 
        donation_type || 'general', 
        related_pet_id || null, 
        related_rescue_id || null, 
        notes || null, 
        is_recurring || false, 
        recurring_frequency || null,
        razorpay_payment_id
      ]
    );

    // Emit real-time event for admins
    const io = req.app.get('io');
    if (io) {
      io.emit('new_donation', { amount: parseFloat(amount) });
    }

    res.status(200).json({ 
      success: true, 
      message: 'Payment verified and donation completed successfully!', 
      data: { id: result.insertId, paymentId: razorpay_payment_id } 
    });

  } catch (error) {
    next(error);
  }
};

const getAllDonations = async (req, res, next) => {
  try {
    const [donations] = await pool.execute('SELECT d.*, u.name as user_name FROM donations d LEFT JOIN users u ON d.donor_id = u.id ORDER BY d.created_at DESC');
    res.json({ success: true, data: { donations } });
  } catch (error) { next(error); }
};

const getMyDonations = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const userEmail = req.user.email;
    const [donations] = await pool.execute(
      'SELECT * FROM donations WHERE donor_id = ? OR donor_email = ? ORDER BY created_at DESC', 
      [userId, userEmail]
    );
    res.json({ success: true, data: { donations } });
  } catch (error) { next(error); }
};

const getDonationStats = async (req, res, next) => {
  try {
    const [total] = await pool.execute("SELECT SUM(amount) as total, COUNT(*) as count FROM donations WHERE payment_status = 'completed'");
    const [monthly] = await pool.execute("SELECT DATE_FORMAT(created_at, '%Y-%m') as month, SUM(amount) as total FROM donations WHERE payment_status = 'completed' GROUP BY month ORDER BY month DESC LIMIT 12");
    res.json({ success: true, data: { totalAmount: total[0].total || 0, totalCount: total[0].count, monthly } });
  } catch (error) { next(error); }
};

module.exports = { createDonation, createRazorpayOrder, verifyRazorpayPayment, getAllDonations, getMyDonations, getDonationStats };
