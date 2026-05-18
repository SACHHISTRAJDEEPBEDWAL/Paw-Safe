// ========================================
// RESCUE CONTROLLER
// ========================================
const { pool } = require('../config/database');
const { sendEmail } = require('../config/email');
const { criticalRescueAdminEmail } = require('../utils/emailTemplates');

const getAllRescues = async (req, res, next) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;
    let query = `SELECT r.*, u1.name as reporter_name, u2.name as volunteer_name FROM rescue_requests r LEFT JOIN users u1 ON r.reporter_id = u1.id LEFT JOIN users u2 ON r.assigned_volunteer_id = u2.id WHERE 1=1`;
    const params = [];
    if (status) { query += ' AND r.status = ?'; params.push(status); }
    if (priority) { query += ' AND r.priority = ?'; params.push(priority); }
    query += ' ORDER BY FIELD(r.priority, "critical","high","normal","low"), r.created_at DESC';
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ' LIMIT ? OFFSET ?'; params.push(parseInt(limit), offset);
    const [rescues] = await pool.execute(query, params);
    const [countRes] = await pool.execute('SELECT COUNT(*) as total FROM rescue_requests', []);
    res.json({ success: true, data: { rescues, total: countRes[0].total } });
  } catch (error) { next(error); }
};

const getRescue = async (req, res, next) => {
  try {
    const [rescues] = await pool.execute(`SELECT r.*, u1.name as reporter_name, u1.phone as reporter_phone, u2.name as volunteer_name, u2.phone as volunteer_phone FROM rescue_requests r LEFT JOIN users u1 ON r.reporter_id = u1.id LEFT JOIN users u2 ON r.assigned_volunteer_id = u2.id WHERE r.id = ?`, [req.params.id]);
    if (rescues.length === 0) return res.status(404).json({ success: false, error: 'Rescue request not found.' });
    res.json({ success: true, data: { rescue: rescues[0] } });
  } catch (error) { next(error); }
};

const createRescue = async (req, res, next) => {
  try {
    const { animal_type, description, location_address, latitude, longitude, priority } = req.body;
    if (!description || !location_address) return res.status(400).json({ success: false, error: 'Description and location are required.' });
    const reporterId = req.user ? req.user.userId : null;
    const [result] = await pool.execute(
      `INSERT INTO rescue_requests (reporter_id, animal_type, description, location_address, latitude, longitude, priority) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [reporterId, animal_type || 'Unknown', description, location_address, latitude || null, longitude || null, priority || 'normal']
    );
    if (req.files && req.files.length > 0) {
      const imageUrls = req.files.map(f => f.path || `/uploads/rescues/${f.filename}`);
      await pool.execute('UPDATE rescue_requests SET rescue_images = ? WHERE id = ?', [JSON.stringify(imageUrls), result.insertId]);
    }
    
    // If it's a life-threatening / critical rescue, notify the admin
    if (priority === 'critical') {
      const [admins] = await pool.execute("SELECT email FROM users WHERE role = 'admin'");
      const adminEmails = admins.map(a => a.email);
      
      if (adminEmails.length > 0) {
        const adminEmailList = adminEmails.join(',');
        sendEmail({
          to: process.env.OVERRIDE_EMAIL || adminEmailList,
          subject: `[Intended for: ${adminEmailList}] 🚨 URGENT: Life-Threatening Rescue Reported!`,
          html: criticalRescueAdminEmail({ animal_type: animal_type || 'Unknown', location_address, description })
        }).catch(err => console.log('Failed to send critical rescue alert email:', err.message));
      }
    }

    // Emit real-time event for admins
    const io = req.app.get('io');
    if (io) {
      io.emit('new_rescue', { id: result.insertId, animal_type, priority, status: 'reported' });
    }

    res.status(201).json({ success: true, message: 'Rescue request submitted!', data: { id: result.insertId } });
  } catch (error) { next(error); }
};

const updateRescue = async (req, res, next) => {
  try {
    const { status, priority, rescue_notes } = req.body;
    const fields = [], values = [];
    if (status) { fields.push('status = ?'); values.push(status); if (status === 'rescued') fields.push('rescued_at = NOW()'); if (status === 'completed') fields.push('completed_at = NOW()'); }
    if (priority) { fields.push('priority = ?'); values.push(priority); }
    if (rescue_notes) { fields.push('rescue_notes = ?'); values.push(rescue_notes); }
    if (fields.length === 0) return res.status(400).json({ success: false, error: 'No fields to update.' });
    values.push(req.params.id);
    await pool.execute(`UPDATE rescue_requests SET ${fields.join(', ')} WHERE id = ?`, values);
    const [updated] = await pool.execute('SELECT * FROM rescue_requests WHERE id = ?', [req.params.id]);

    const io = req.app.get('io');
    if (io) {
      io.emit('rescue_updated', { rescue: updated[0] });
    }

    res.json({ success: true, data: { rescue: updated[0] } });
  } catch (error) { next(error); }
};

const assignRescue = async (req, res, next) => {
  try {
    const { volunteer_id } = req.body;
    if (!volunteer_id) return res.status(400).json({ success: false, error: 'Volunteer ID required.' });
    await pool.execute(`UPDATE rescue_requests SET assigned_volunteer_id = ?, status = 'assigned', assigned_at = NOW() WHERE id = ?`, [volunteer_id, req.params.id]);
    await pool.execute(`INSERT INTO notifications (user_id, title, message, type, related_entity_type, related_entity_id) VALUES (?, 'New Rescue Assignment', 'You have been assigned a new rescue mission.', 'rescue', 'rescue', ?)`, [volunteer_id, req.params.id]);
    res.json({ success: true, message: 'Rescue assigned to volunteer.' });
  } catch (error) { next(error); }
};

const acceptRescue = async (req, res, next) => {
  try {
    await pool.execute(`UPDATE rescue_requests SET status = 'on_route' WHERE id = ? AND assigned_volunteer_id = ?`, [req.params.id, req.user.userId]);
    res.json({ success: true, message: 'Rescue accepted. On route!' });
  } catch (error) { next(error); }
};

const completeRescue = async (req, res, next) => {
  try {
    const { rescue_notes } = req.body;
    await pool.execute(`UPDATE rescue_requests SET status = 'completed', completed_at = NOW(), rescue_notes = CONCAT(IFNULL(rescue_notes,''), '\n', ?) WHERE id = ?`, [rescue_notes || '', req.params.id]);
    await pool.execute('UPDATE volunteer_availability SET total_rescues = total_rescues + 1 WHERE volunteer_id = ?', [req.user.userId]).catch(() => {});
    res.json({ success: true, message: 'Rescue completed!' });
  } catch (error) { next(error); }
};

module.exports = { getAllRescues, getRescue, createRescue, updateRescue, assignRescue, acceptRescue, completeRescue };
