// ========================================
// ANALYTICS CONTROLLER
// ========================================
const { pool } = require('../config/database');

const getDashboardStats = async (req, res, next) => {
  try {
    const [users] = await pool.execute('SELECT role, COUNT(*) as count FROM users GROUP BY role');
    const [pets] = await pool.execute('SELECT status, COUNT(*) as count FROM pets GROUP BY status');
    const [rescues] = await pool.execute('SELECT status, COUNT(*) as count FROM rescue_requests GROUP BY status');
    const [adoptions] = await pool.execute('SELECT status, COUNT(*) as count FROM adoption_applications GROUP BY status');
    const [donations] = await pool.execute("SELECT SUM(amount) as total FROM donations WHERE payment_status = 'completed'");
    const [recentActivity] = await pool.execute('SELECT al.*, u.name as user_name FROM activity_logs al LEFT JOIN users u ON al.user_id = u.id ORDER BY al.created_at DESC LIMIT 20');
    res.json({ success: true, data: { users: users.reduce((a, r) => ({...a, [r.role]: r.count}), {}), pets: pets.reduce((a, r) => ({...a, [r.status]: r.count}), {}), rescues: rescues.reduce((a, r) => ({...a, [r.status]: r.count}), {}), adoptions: adoptions.reduce((a, r) => ({...a, [r.status]: r.count}), {}), totalDonations: donations[0].total || 0, recentActivity } });
  } catch (error) { next(error); }
};

const getNotifications = async (req, res, next) => {
  try {
    const [notifs] = await pool.execute('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50', [req.user.userId]);
    const [unread] = await pool.execute('SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = FALSE', [req.user.userId]);
    res.json({ success: true, data: { notifications: notifs, unreadCount: unread[0].count } });
  } catch (error) { next(error); }
};

const markNotificationRead = async (req, res, next) => {
  try {
    await pool.execute('UPDATE notifications SET is_read = TRUE WHERE id = ? AND user_id = ?', [req.params.id, req.user.userId]);
    res.json({ success: true });
  } catch (error) { next(error); }
};

const markAllRead = async (req, res, next) => {
  try {
    await pool.execute('UPDATE notifications SET is_read = TRUE WHERE user_id = ?', [req.user.userId]);
    res.json({ success: true });
  } catch (error) { next(error); }
};

const getPublicStats = async (req, res, next) => {
  try {
    const [rescued] = await pool.execute('SELECT COUNT(*) as count FROM pets');
    const [adoptions] = await pool.execute("SELECT COUNT(*) as count FROM adoption_applications WHERE status = 'approved'");
    const [volunteers] = await pool.execute("SELECT COUNT(*) as count FROM users WHERE role = 'volunteer'");
    const [cities] = await pool.execute('SELECT COUNT(DISTINCT shelter_location) as count FROM pets WHERE shelter_location IS NOT NULL');
    
    res.json({ 
      success: true, 
      data: { 
        rescued: rescued[0].count,
        adoptions: adoptions[0].count,
        volunteers: volunteers[0].count,
        cities: cities[0].count || 1 
      } 
    });
  } catch (error) { next(error); }
};

module.exports = { getDashboardStats, getNotifications, markNotificationRead, markAllRead, getPublicStats };
