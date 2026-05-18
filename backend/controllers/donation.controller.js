// ========================================
// DONATION CONTROLLER
// ========================================
const { pool } = require('../config/database');

const createDonation = async (req, res, next) => {
  try {
    const { donor_name, donor_email, donor_phone, amount, payment_method, donation_type, related_pet_id, related_rescue_id, notes, is_recurring, recurring_frequency } = req.body;
    if (!donor_name || !amount || !payment_method) return res.status(400).json({ success: false, error: 'Name, amount, and payment method required.' });
    const donorId = req.user ? req.user.userId : null;
    const [result] = await pool.execute(`INSERT INTO donations (donor_id, donor_name, donor_email, donor_phone, amount, payment_method, donation_type, related_pet_id, related_rescue_id, notes, is_recurring, recurring_frequency, payment_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'completed')`,
      [donorId, donor_name, donor_email||null, donor_phone||null, amount, payment_method, donation_type||'general', related_pet_id||null, related_rescue_id||null, notes||null, is_recurring||false, recurring_frequency||null]);
    res.status(201).json({ success: true, message: 'Donation received! Thank you!', data: { id: result.insertId } });
  } catch (error) { next(error); }
};

const getAllDonations = async (req, res, next) => {
  try {
    const [donations] = await pool.execute('SELECT d.*, u.name as user_name FROM donations d LEFT JOIN users u ON d.donor_id = u.id ORDER BY d.created_at DESC');
    res.json({ success: true, data: { donations } });
  } catch (error) { next(error); }
};

const getMyDonations = async (req, res, next) => {
  try {
    const [donations] = await pool.execute('SELECT * FROM donations WHERE donor_id = ? ORDER BY created_at DESC', [req.user.userId]);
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

module.exports = { createDonation, getAllDonations, getMyDonations, getDonationStats };
