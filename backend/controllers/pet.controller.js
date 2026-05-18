// ========================================
// PET CONTROLLER
// CRUD operations for pet management
// ========================================
const { pool } = require('../config/database');

const getAllPets = async (req, res, next) => {
  try {
    const { species, status, gender, size, search, sort, page = 1, limit = 12, vaccination_status } = req.query;
    let query = `SELECT p.*, (SELECT image_url FROM pet_images WHERE pet_id = p.id AND is_primary = TRUE LIMIT 1) as primary_image, u.name as created_by_name FROM pets p LEFT JOIN users u ON p.created_by = u.id WHERE 1=1`;
    const params = [];
    if (species) { query += ' AND p.species = ?'; params.push(species); }
    if (status) { query += ' AND p.status = ?'; params.push(status); } else { query += " AND p.status = 'available'"; }
    if (gender) { query += ' AND p.gender = ?'; params.push(gender); }
    if (size) { query += ' AND p.size = ?'; params.push(size); }
    if (vaccination_status) { query += ' AND p.vaccination_status = ?'; params.push(vaccination_status); }
    if (search) { query += ' AND (p.name LIKE ? OR p.breed LIKE ?)'; const s = `%${search}%`; params.push(s, s); }

    const countQuery = query.replace(/SELECT p\.\*.*FROM/, 'SELECT COUNT(*) as total FROM');
    const [countResult] = await pool.execute(countQuery, params);
    const total = countResult[0].total;

    switch (sort) {
      case 'oldest': query += ' ORDER BY p.created_at ASC'; break;
      case 'name': query += ' ORDER BY p.name ASC'; break;
      default: query += ' ORDER BY p.created_at DESC';
    }
    const offset = (parseInt(page) - 1) * parseInt(limit);
    query += ' LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);
    const [pets] = await pool.execute(query, params);
    res.json({ success: true, data: { pets, pagination: { total, page: parseInt(page), limit: parseInt(limit), totalPages: Math.ceil(total / parseInt(limit)) } } });
  } catch (error) { next(error); }
};

const getPet = async (req, res, next) => {
  try {
    const [pets] = await pool.execute(`SELECT p.*, u.name as created_by_name FROM pets p LEFT JOIN users u ON p.created_by = u.id WHERE p.id = ?`, [req.params.id]);
    if (pets.length === 0) return res.status(404).json({ success: false, error: 'Pet not found.' });
    const [images] = await pool.execute('SELECT * FROM pet_images WHERE pet_id = ? ORDER BY is_primary DESC', [req.params.id]);
    const [medical] = await pool.execute('SELECT * FROM medical_records WHERE pet_id = ? ORDER BY record_date DESC', [req.params.id]);
    res.json({ success: true, data: { pet: { ...pets[0], images, medical_records: medical } } });
  } catch (error) { next(error); }
};

const createPet = async (req, res, next) => {
  try {
    const { name, species, breed, age_years, age_months, gender, size, color, description, temperament, special_needs, vaccination_status, spayed_neutered, adoption_fee, shelter_location, intake_date } = req.body;
    if (!name || !species || !gender || !size) return res.status(400).json({ success: false, error: 'Name, species, gender, and size are required.' });
    const [result] = await pool.execute(
      `INSERT INTO pets (name, species, breed, age_years, age_months, gender, size, color, description, temperament, special_needs, vaccination_status, spayed_neutered, adoption_fee, shelter_location, intake_date, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, species, breed || null, age_years || 0, age_months || 0, gender, size, color || null, description || null, temperament || null, special_needs || null, vaccination_status || 'unknown', spayed_neutered || false, adoption_fee || 0, shelter_location || null, intake_date || null, req.user.userId]
    );
    if (req.files && req.files.length > 0) {
      for (let i = 0; i < req.files.length; i++) {
        const imageUrl = req.files[i].path || `/uploads/pets/${req.files[i].filename}`;
        await pool.execute('INSERT INTO pet_images (pet_id, image_url, is_primary) VALUES (?, ?, ?)', [result.insertId, imageUrl, i === 0]);
      }
    }
    const [newPet] = await pool.execute('SELECT * FROM pets WHERE id = ?', [result.insertId]);
    res.status(201).json({ success: true, message: 'Pet created!', data: { pet: newPet[0] } });
  } catch (error) { next(error); }
};

const updatePet = async (req, res, next) => {
  try {
    const [existing] = await pool.execute('SELECT id FROM pets WHERE id = ?', [req.params.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, error: 'Pet not found.' });
    const allowedFields = ['name','species','breed','age_years','age_months','gender','size','color','description','temperament','special_needs','vaccination_status','spayed_neutered','status','adoption_fee','shelter_location','intake_date'];
    const fields = [], values = [];
    for (const f of allowedFields) { if (req.body[f] !== undefined) { fields.push(`${f} = ?`); values.push(req.body[f]); } }
    if (fields.length === 0) return res.status(400).json({ success: false, error: 'No fields to update.' });
    values.push(req.params.id);
    await pool.execute(`UPDATE pets SET ${fields.join(', ')} WHERE id = ?`, values);
    const [updated] = await pool.execute('SELECT * FROM pets WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Pet updated.', data: { pet: updated[0] } });
  } catch (error) { next(error); }
};

const deletePet = async (req, res, next) => {
  try {
    const [existing] = await pool.execute('SELECT id FROM pets WHERE id = ?', [req.params.id]);
    if (existing.length === 0) return res.status(404).json({ success: false, error: 'Pet not found.' });
    await pool.execute('DELETE FROM pets WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: 'Pet deleted.' });
  } catch (error) { next(error); }
};

const uploadPetImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ success: false, error: 'No images uploaded.' });
    const images = [];
    for (const file of req.files) {
      const imageUrl = file.path || `/uploads/pets/${file.filename}`;
      const [r] = await pool.execute('INSERT INTO pet_images (pet_id, image_url, is_primary) VALUES (?, ?, FALSE)', [req.params.id, imageUrl]);
      images.push({ id: r.insertId, image_url: imageUrl });
    }
    res.json({ success: true, data: { images } });
  } catch (error) { next(error); }
};

const getPetMedicalRecords = async (req, res, next) => {
  try {
    const [records] = await pool.execute('SELECT mr.*, u.name as created_by_name FROM medical_records mr LEFT JOIN users u ON mr.created_by = u.id WHERE mr.pet_id = ? ORDER BY mr.record_date DESC', [req.params.id]);
    res.json({ success: true, data: { records } });
  } catch (error) { next(error); }
};

const addMedicalRecord = async (req, res, next) => {
  try {
    const { record_date, record_type, vet_name, diagnosis, treatment, medications, next_appointment, cost, notes } = req.body;
    if (!record_date || !record_type) return res.status(400).json({ success: false, error: 'Record date and type are required.' });
    const [result] = await pool.execute(`INSERT INTO medical_records (pet_id, record_date, record_type, vet_name, diagnosis, treatment, medications, next_appointment, cost, notes, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.params.id, record_date, record_type, vet_name||null, diagnosis||null, treatment||null, medications||null, next_appointment||null, cost||null, notes||null, req.user.userId]);
    res.status(201).json({ success: true, data: { id: result.insertId } });
  } catch (error) { next(error); }
};

const { sendEmail } = require('../config/email');

const expressInterest = async (req, res, next) => {
  try {
    const [petResult] = await pool.execute('SELECT * FROM pets WHERE id = ?', [req.params.id]);
    if (petResult.length === 0) return res.status(404).json({ success: false, error: 'Pet not found' });
    
    const pet = petResult[0];
    const userEmail = req.user ? req.user.email : 'A visitor';
    
    // As per user request, send ALL emails to sachhist.bedwal@bca.christuniversity.in
    const targetEmail = 'sachhist.bedwal@bca.christuniversity.in';
    await sendEmail({
      to: process.env.OVERRIDE_EMAIL || targetEmail,
      subject: `[Intended for: ${targetEmail}] Someone is interested in adopting ${pet.name}!`,
      html: `
        <h2>Interest in Pet Adoption</h2>
        <p><strong>Pet Name:</strong> ${pet.name}</p>
        <p><strong>Species:</strong> ${pet.species}</p>
        <p><strong>User Email:</strong> ${userEmail}</p>
        <p>They clicked the heart button on the website!</p>
      `
    });
    
    res.json({ success: true, message: 'Interest registered and facility notified!' });
  } catch (error) { next(error); }
};

module.exports = { getAllPets, getPet, createPet, updatePet, deletePet, uploadPetImages, getPetMedicalRecords, addMedicalRecord, expressInterest };
