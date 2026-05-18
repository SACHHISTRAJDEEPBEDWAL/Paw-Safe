// ========================================
// AUTHENTICATION CONTROLLER
// Handles register, login, password reset, email verification
// ========================================
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const { pool } = require('../config/database');
const { sendEmail } = require('../config/email');
const { verificationEmail, passwordResetEmail } = require('../utils/emailTemplates');
require('dotenv').config();

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ========================================
// REGISTER
// ========================================
const register = async (req, res, next) => {
  try {
    const { name, email, password, role, phone, address } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Name, email, and password are required.' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, error: 'Invalid email format.' });
    }

    // Validate password strength
    if (password.length < 8) {
      return res.status(400).json({ success: false, error: 'Password must be at least 8 characters long.' });
    }

    // Check if user already exists
    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(409).json({ success: false, error: 'An account with this email already exists.' });
    }

    // Only allow visitor and volunteer self-registration
    const allowedRoles = ['visitor', 'volunteer'];
    const userRole = allowedRoles.includes(role) ? role : 'visitor';

    // Hash password
    const password_hash = await bcrypt.hash(password, 10);
    const verification_token = uuidv4();

    // Insert user
    const [result] = await pool.execute(
      `INSERT INTO users (name, email, password_hash, role, phone, address, verification_token, is_verified) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, password_hash, userRole, phone || null, address || null, verification_token, false]
    );

    // Send verification email (non-blocking)
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verification_token}`;
    sendEmail({
      to: process.env.OVERRIDE_EMAIL || email,
      subject: `[Intended for: ${email}] Verify Your PawSafe Account`,
      html: verificationEmail(name, verificationUrl)
    }).catch(err => console.log('Email send failed:', err.message));

    // Generate token so user can login immediately
    const token = generateToken({ id: result.insertId, email, role: userRole, name });

    res.status(201).json({
      success: true,
      message: 'Registration successful! Please check your email for verification.',
      data: {
        token,
        user: {
          id: result.insertId,
          name,
          email,
          role: userRole,
          is_verified: false
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// ========================================
// LOGIN
// ========================================
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    // Find user by email
    const [users] = await pool.execute(
      'SELECT id, name, email, password_hash, role, phone, address, is_verified, profile_image, status FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    const user = users[0];

    // Check if account is suspended
    if (user.status === 'suspended') {
      return res.status(403).json({ success: false, error: 'Your account has been suspended. Please contact support.' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    // Generate token
    const token = generateToken(user);

    // Log activity
    await pool.execute(
      'INSERT INTO activity_logs (user_id, action, details, ip_address) VALUES (?, ?, ?, ?)',
      [user.id, 'login', 'User logged in successfully', req.ip]
    ).catch(() => {}); // Non-critical, don't fail on log error

    res.json({
      success: true,
      message: 'Login successful!',
      data: {
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address,
          is_verified: user.is_verified,
          profile_image: user.profile_image
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// ========================================
// GET CURRENT USER
// ========================================
const getMe = async (req, res, next) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, name, email, role, phone, address, is_verified, profile_image, status, created_at FROM users WHERE id = ?',
      [req.user.userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ success: false, error: 'User not found.' });
    }

    res.json({ success: true, data: { user: users[0] } });
  } catch (error) {
    next(error);
  }
};

// ========================================
// UPDATE PROFILE
// ========================================
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address } = req.body;
    const userId = req.user.userId;

    const fields = [];
    const values = [];

    if (name) { fields.push('name = ?'); values.push(name); }
    if (phone !== undefined) { fields.push('phone = ?'); values.push(phone); }
    if (address !== undefined) { fields.push('address = ?'); values.push(address); }

    if (req.file) {
      const imageUrl = req.file.path || req.file.filename;
      fields.push('profile_image = ?');
      values.push(imageUrl);
    }

    if (fields.length === 0) {
      return res.status(400).json({ success: false, error: 'No fields to update.' });
    }

    values.push(userId);
    await pool.execute(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);

    const [updated] = await pool.execute(
      'SELECT id, name, email, role, phone, address, profile_image FROM users WHERE id = ?',
      [userId]
    );

    res.json({ success: true, message: 'Profile updated.', data: { user: updated[0] } });
  } catch (error) {
    next(error);
  }
};

// ========================================
// VERIFY EMAIL
// ========================================
const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({ success: false, error: 'Verification token required.' });
    }

    const [users] = await pool.execute(
      'SELECT id FROM users WHERE verification_token = ? AND is_verified = FALSE',
      [token]
    );

    if (users.length === 0) {
      return res.status(400).json({ success: false, error: 'Invalid or expired verification token.' });
    }

    await pool.execute(
      'UPDATE users SET is_verified = TRUE, verification_token = NULL WHERE id = ?',
      [users[0].id]
    );

    res.json({ success: true, message: 'Email verified successfully!' });
  } catch (error) {
    next(error);
  }
};

// ========================================
// FORGOT PASSWORD
// ========================================
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, error: 'Email is required.' });
    }

    const [users] = await pool.execute('SELECT id, name FROM users WHERE email = ?', [email]);

    // Don't reveal if user exists
    if (users.length === 0) {
      return res.json({ success: true, message: 'If that email is registered, a reset link has been sent.' });
    }

    const resetToken = uuidv4();
    const expiry = new Date(Date.now() + 3600000); // 1 hour

    await pool.execute(
      'UPDATE users SET reset_token = ?, reset_token_expiry = ? WHERE id = ?',
      [resetToken, expiry, users[0].id]
    );

    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    sendEmail({
      to: process.env.OVERRIDE_EMAIL || email,
      subject: `[Intended for: ${email}] Reset Your PawSafe Password`,
      html: passwordResetEmail(users[0].name, resetUrl)
    }).catch(err => console.log('Reset email failed:', err.message));

    res.json({ success: true, message: 'If that email is registered, a reset link has been sent.' });
  } catch (error) {
    next(error);
  }
};

// ========================================
// RESET PASSWORD
// ========================================
const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;

    if (!token || !password) {
      return res.status(400).json({ success: false, error: 'Token and new password are required.' });
    }

    if (password.length < 8) {
      return res.status(400).json({ success: false, error: 'Password must be at least 8 characters.' });
    }

    const [users] = await pool.execute(
      'SELECT id FROM users WHERE reset_token = ? AND reset_token_expiry > NOW()',
      [token]
    );

    if (users.length === 0) {
      return res.status(400).json({ success: false, error: 'Invalid or expired reset token.' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    await pool.execute(
      'UPDATE users SET password_hash = ?, reset_token = NULL, reset_token_expiry = NULL WHERE id = ?',
      [password_hash, users[0].id]
    );

    res.json({ success: true, message: 'Password reset successful! Please login with your new password.' });
  } catch (error) {
    next(error);
  }
};

// ========================================
// CHANGE PASSWORD (authenticated)
// ========================================
const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.userId;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, error: 'Current and new passwords are required.' });
    }

    const [users] = await pool.execute('SELECT password_hash FROM users WHERE id = ?', [userId]);
    
    const isValid = await bcrypt.compare(currentPassword, users[0].password_hash);
    if (!isValid) {
      return res.status(400).json({ success: false, error: 'Current password is incorrect.' });
    }

    const password_hash = await bcrypt.hash(newPassword, 10);
    await pool.execute('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash, userId]);

    res.json({ success: true, message: 'Password changed successfully!' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register, login, getMe, updateProfile,
  verifyEmail, forgotPassword, resetPassword, changePassword
};
