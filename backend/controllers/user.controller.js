// ========================================
// USER CONTROLLER (Admin)
// ========================================
const { pool } = require('../config/database');

const getAllUsers = async (req, res, next) => {
  try {
    const { role, status, search } = req.query;
    let query = 'SELECT id, name, email, role, phone, is_verified, status, created_at FROM users WHERE 1=1';
    const params = [];
    if (role) { query += ' AND role = ?'; params.push(role); }
    if (status) { query += ' AND status = ?'; params.push(status); }
    if (search) { query += ' AND (name LIKE ? OR email LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }
    query += ' ORDER BY created_at DESC';
    const [users] = await pool.execute(query, params);
    res.json({ success: true, data: { users } });
  } catch (error) { next(error); }
};

const getUser = async (req, res, next) => {
  try {
    const [users] = await pool.execute('SELECT id, name, email, role, phone, address, is_verified, profile_image, status, created_at FROM users WHERE id = ?', [req.params.id]);
    if (users.length === 0) return res.status(404).json({ success: false, error: 'User not found.' });
    res.json({ success: true, data: { user: users[0] } });
  } catch (error) { next(error); }
};

const updateUser = async (req, res, next) => {
  try {
    const { role, status } = req.body;
    const fields = [], values = [];
    if (role) { fields.push('role = ?'); values.push(role); }
    if (status) { fields.push('status = ?'); values.push(status); }
    if (fields.length === 0) return res.status(400).json({ success: false, error: 'No fields to update.' });
    values.push(req.params.id);
    await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
    res.json({ success: true, message: 'User updated.' });
  } catch (error) { next(error); }
};

const deleteUser = async (req, res, next) => {
  try {
    await pool.execute('DELETE FROM users WHERE id = ? AND role != "admin"', [req.params.id]);
    res.json({ success: true, message: 'User deleted.' });
  } catch (error) { next(error); }
};

const getVolunteers = async (req, res, next) => {
  try {
    const [volunteers] = await pool.execute(`SELECT u.id, u.name, u.email, u.phone, u.status, va.is_available, va.total_rescues, va.rating, va.has_vehicle, va.service_radius_km FROM users u LEFT JOIN volunteer_availability va ON u.id = va.volunteer_id WHERE u.role = 'volunteer' ORDER BY va.rating DESC`);
    res.json({ success: true, data: { volunteers } });
  } catch (error) { next(error); }
};

module.exports = { getAllUsers, getUser, updateUser, deleteUser, getVolunteers };
