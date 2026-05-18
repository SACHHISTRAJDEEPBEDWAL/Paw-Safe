const { pool } = require('../config/database');

// Create a new submission (Public or Authenticated)
const submitContent = async (req, res, next) => {
  try {
    const { topic, title, body } = req.body;
    if (!topic || !title || !body) {
      return res.status(400).json({ success: false, error: 'Topic, title, and body are required.' });
    }
    const userId = req.user ? req.user.userId : null;
    
    await pool.execute(
      'INSERT INTO user_content_submissions (user_id, topic, title, body) VALUES (?, ?, ?, ?)',
      [userId, topic, title, body]
    );
    
    res.status(201).json({ success: true, message: 'Content submitted successfully for admin review.' });
  } catch (error) {
    next(error);
  }
};

// Get pending submissions (Admin only)
const getPendingContent = async (req, res, next) => {
  try {
    const [submissions] = await pool.execute(`
      SELECT c.*, u.name as author_name, u.email as author_email 
      FROM user_content_submissions c 
      LEFT JOIN users u ON c.user_id = u.id 
      WHERE c.status = 'pending' 
      ORDER BY c.created_at DESC
    `);
    res.json({ success: true, data: { submissions } });
  } catch (error) {
    next(error);
  }
};

// Update submission status (Admin only)
const updateContentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status.' });
    }
    
    await pool.execute(
      'UPDATE user_content_submissions SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    
    res.json({ success: true, message: `Content ${status} successfully.` });
  } catch (error) {
    next(error);
  }
};

// Get approved content for a specific topic (Public)
const getApprovedContent = async (req, res, next) => {
  try {
    const { topic } = req.params;
    const [content] = await pool.execute(`
      SELECT c.*, u.name as author_name 
      FROM user_content_submissions c 
      LEFT JOIN users u ON c.user_id = u.id 
      WHERE c.topic = ? AND c.status = 'approved' 
      ORDER BY c.created_at DESC
    `, [topic]);
    
    res.json({ success: true, data: { content } });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContent,
  getPendingContent,
  updateContentStatus,
  getApprovedContent
};
