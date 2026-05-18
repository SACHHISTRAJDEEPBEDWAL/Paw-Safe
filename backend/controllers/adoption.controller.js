// ========================================
// ADOPTION CONTROLLER
// ========================================
const { pool } = require('../config/database');

const getAllAdoptions = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    let query = `SELECT a.*, p.name as pet_name, p.species, u.name as adopter_name, u.email as adopter_email FROM adoption_applications a JOIN pets p ON a.pet_id = p.id JOIN users u ON a.adopter_id = u.id WHERE 1=1`;
    const params = [];
    if (status) { query += ' AND a.status = ?'; params.push(status); }
    query += ' ORDER BY a.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), (parseInt(page)-1)*parseInt(limit));
    const [apps] = await pool.execute(query, params);
    res.json({ success: true, data: { applications: apps } });
  } catch (error) { next(error); }
};

const getAdoption = async (req, res, next) => {
  try {
    const [apps] = await pool.execute(`SELECT a.*, p.name as pet_name, p.species, p.breed, u.name as adopter_name, u.email as adopter_email, u.phone as adopter_phone, u2.name as reviewer_name FROM adoption_applications a JOIN pets p ON a.pet_id = p.id JOIN users u ON a.adopter_id = u.id LEFT JOIN users u2 ON a.reviewed_by = u2.id WHERE a.id = ?`, [req.params.id]);
    if (apps.length === 0) return res.status(404).json({ success: false, error: 'Application not found.' });
    res.json({ success: true, data: { application: apps[0] } });
  } catch (error) { next(error); }
};

const createAdoption = async (req, res, next) => {
  try {
    const { pet_id, home_type, has_yard, has_other_pets, other_pets_description, experience_level, reason_for_adoption, work_schedule, can_afford_care, reference_info } = req.body;
    if (!pet_id || !home_type || !experience_level || !reason_for_adoption) return res.status(400).json({ success: false, error: 'Missing required fields.' });
    const [existing] = await pool.execute('SELECT id FROM adoption_applications WHERE pet_id = ? AND adopter_id = ? AND status NOT IN ("rejected","withdrawn")', [pet_id, req.user.userId]);
    if (existing.length > 0) return res.status(409).json({ success: false, error: 'You already have an active application for this pet.' });
    const [result] = await pool.execute(`INSERT INTO adoption_applications (pet_id, adopter_id, home_type, has_yard, has_other_pets, other_pets_description, experience_level, reason_for_adoption, work_schedule, can_afford_care, reference_info) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [pet_id, req.user.userId, home_type, has_yard||false, has_other_pets||false, other_pets_description||null, experience_level, reason_for_adoption, work_schedule||null, can_afford_care!==false, reference_info||null]);
    res.status(201).json({ success: true, message: 'Application submitted!', data: { id: result.insertId } });
  } catch (error) { next(error); }
};

const reviewAdoption = async (req, res, next) => {
  try {
    const { status, review_notes } = req.body;
    if (!['under_review','approved','rejected'].includes(status)) return res.status(400).json({ success: false, error: 'Invalid status.' });
    await pool.execute(`UPDATE adoption_applications SET status = ?, review_notes = ?, reviewed_by = ?, reviewed_at = NOW() WHERE id = ?`, [status, review_notes||null, req.user.userId, req.params.id]);
    if (status === 'approved') {
      const [app] = await pool.execute('SELECT pet_id FROM adoption_applications WHERE id = ?', [req.params.id]);
      if (app.length > 0) await pool.execute("UPDATE pets SET status = 'adopted' WHERE id = ?", [app[0].pet_id]);
    }
    res.json({ success: true, message: `Application ${status}.` });
  } catch (error) { next(error); }
};

const getMyAdoptions = async (req, res, next) => {
  try {
    const [apps] = await pool.execute(`SELECT a.*, p.name as pet_name, p.species, (SELECT image_url FROM pet_images WHERE pet_id = p.id AND is_primary = TRUE LIMIT 1) as pet_image FROM adoption_applications a JOIN pets p ON a.pet_id = p.id WHERE a.adopter_id = ? ORDER BY a.created_at DESC`, [req.user.userId]);
    res.json({ success: true, data: { applications: apps } });
  } catch (error) { next(error); }
};

const withdrawAdoption = async (req, res, next) => {
  try {
    await pool.execute("UPDATE adoption_applications SET status = 'withdrawn' WHERE id = ? AND adopter_id = ?", [req.params.id, req.user.userId]);
    res.json({ success: true, message: 'Application withdrawn.' });
  } catch (error) { next(error); }
};

module.exports = { getAllAdoptions, getAdoption, createAdoption, reviewAdoption, getMyAdoptions, withdrawAdoption };
