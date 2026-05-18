// ========================================
// LOST & FOUND CONTROLLER
// ========================================
const { pool } = require('../config/database');

const getAllReports = async (req, res, next) => {
  try {
    const { report_type, status, species } = req.query;
    let query = 'SELECT lf.*, u.name as reporter_user_name FROM lost_found_reports lf LEFT JOIN users u ON lf.reporter_id = u.id WHERE lf.status != "archived"';
    const params = [];
    if (report_type) { query += ' AND lf.report_type = ?'; params.push(report_type); }
    if (status) { query += ' AND lf.status = ?'; params.push(status); }
    if (species) { query += ' AND lf.species = ?'; params.push(species); }
    query += ' ORDER BY lf.created_at DESC';
    const [reports] = await pool.execute(query, params);
    res.json({ success: true, data: { reports } });
  } catch (error) { next(error); }
};

const getReport = async (req, res, next) => {
  try {
    const [reports] = await pool.execute('SELECT * FROM lost_found_reports WHERE id = ?', [req.params.id]);
    if (reports.length === 0) return res.status(404).json({ success: false, error: 'Report not found.' });
    res.json({ success: true, data: { report: reports[0] } });
  } catch (error) { next(error); }
};

const createReport = async (req, res, next) => {
  try {
    const { report_type, pet_name, species, breed, color, distinguishing_features, last_seen_date, last_seen_location, latitude, longitude, contact_name, contact_phone, contact_email, description } = req.body;
    if (!report_type || !species || !last_seen_location || !contact_name || !contact_phone) return res.status(400).json({ success: false, error: 'Missing required fields.' });
    const reporterId = req.user ? req.user.userId : null;
    let imageUrl = null;
    if (req.file) imageUrl = req.file.path || `/uploads/lostfound/${req.file.filename}`;
    const [result] = await pool.execute(`INSERT INTO lost_found_reports (reporter_id, report_type, pet_name, species, breed, color, distinguishing_features, last_seen_date, last_seen_location, latitude, longitude, contact_name, contact_phone, contact_email, description, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [reporterId, report_type, pet_name||null, species, breed||null, color||null, distinguishing_features||null, last_seen_date||null, last_seen_location, latitude||null, longitude||null, contact_name, contact_phone, contact_email||null, description||null, imageUrl]);
    res.status(201).json({ success: true, message: 'Report submitted!', data: { id: result.insertId } });
  } catch (error) { next(error); }
};

const updateReport = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (status) await pool.execute('UPDATE lost_found_reports SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ success: true, message: 'Report updated.' });
  } catch (error) { next(error); }
};

const findMatches = async (req, res, next) => {
  try {
    const [report] = await pool.execute('SELECT * FROM lost_found_reports WHERE id = ?', [req.params.id]);
    if (report.length === 0) return res.status(404).json({ success: false, error: 'Report not found.' });
    const r = report[0];
    const oppositeType = r.report_type === 'lost' ? 'found' : 'lost';
    const [matches] = await pool.execute(`SELECT * FROM lost_found_reports WHERE report_type = ? AND species = ? AND status = 'active' AND id != ? ORDER BY created_at DESC`, [oppositeType, r.species, r.id]);
    res.json({ success: true, data: { matches } });
  } catch (error) { next(error); }
};

const deleteReport = async (req, res, next) => {
  try {
    const { id: reportId } = req.params;
    const { userId } = req.user;
    
    // Check if report exists and belongs to user
    const [reports] = await pool.execute('SELECT reporter_id FROM lost_found_reports WHERE id = ?', [reportId]);
    
    if (reports.length === 0) {
      return res.status(404).json({ success: false, error: 'Report not found.' });
    }
    
    if (reports[0].reporter_id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, error: 'Unauthorized to delete this report.' });
    }
    
    // Soft delete: keep the details stored but hide it from the active list
    await pool.execute("UPDATE lost_found_reports SET status = 'archived' WHERE id = ?", [reportId]);
    
    res.json({ success: true, message: 'Report deleted successfully (archived).' });
  } catch (error) { next(error); }
};

module.exports = { getAllReports, getReport, createReport, updateReport, findMatches, deleteReport };
