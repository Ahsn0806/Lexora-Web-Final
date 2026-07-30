const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const { pool } = require('../database/connection');
const sendEmail = require('../utils/sendEmail');

// Generate JWT token
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, nim: user.nim, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validasi gagal', errors: errors.array() });
    }

    const { nim, nama, email, password, prodi, angkatan } = req.body;

    // Check if email or NIM already exists
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ? OR nim = ?', [email, nim]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Email atau NIM sudah terdaftar.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Generate avatar from name initials
    const avatar = nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    // Insert new user
    const [result] = await pool.query(
      `INSERT INTO users (nim, nama, email, password, role, prodi, angkatan, avatar) 
       VALUES (?, ?, ?, ?, 'member', ?, ?, ?)`,
      [nim, nama, email, hashedPassword, prodi || null, angkatan || null, avatar]
    );

    res.status(201).json({
      success: true,
      message: 'Registrasi berhasil! Silakan login.',
      data: { id: result.insertId, nim, nama, email }
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validasi gagal', errors: errors.array() });
    }

    const { email, password } = req.body;

    // Find user by email
    const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ success: false, message: 'Email atau password salah.' });
    }

    const user = users[0];

    // Check if user is active
    if (user.status === 'nonaktif') {
      return res.status(403).json({ success: false, message: 'Akun Anda telah dinonaktifkan. Hubungi admin.' });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Email atau password salah.' });
    }

    // Generate token
    const token = generateToken(user);

    res.json({
      success: true,
      message: 'Login berhasil!',
      data: {
        token,
        user: {
          id: user.id,
          nim: user.nim,
          nama: user.nama,
          email: user.email,
          role: user.role,
          prodi: user.prodi,
          angkatan: user.angkatan,
          status: user.status,
          limit_pinjam: user.limit_pinjam,
          denda_sirkulasi: user.denda_sirkulasi,
          avatar: user.avatar,
          tgl_bergabung: user.tgl_bergabung
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me
exports.getMe = async (req, res, next) => {
  try {
    const [users] = await pool.query(
      'SELECT id, nim, nama, email, role, prodi, angkatan, status, limit_pinjam, denda_sirkulasi, avatar, tgl_bergabung FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });
    }

    res.json({ success: true, data: users[0] });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/forgot-password
exports.forgotPassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validasi gagal', errors: errors.array() });
    }

    const { email } = req.body;
    const [users] = await pool.query('SELECT nama FROM users WHERE email = ?', [email]);
    
    if (users.length > 0) {
      const user = users[0];
      const resetUrl = `http://localhost:5173/?page=reset-password&email=${encodeURIComponent(email)}`;
      
      const message = `Halo ${user.nama},\n\nAnda menerima email ini karena Anda (atau orang lain) telah mengajukan permintaan reset password untuk akun Anda di perpustakaan Lexora.\n\nSilakan klik link berikut atau tempel di browser Anda untuk menyelesaikan proses:\n\n${resetUrl}\n\nJika Anda tidak meminta ini, silakan abaikan email ini dan password Anda tidak akan berubah.`;
      
      const html = `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h2 style="color: #185FA5; text-align: center;">Reset Password Lexora Library</h2>
          <p>Halo <strong>${user.nama}</strong>,</p>
          <p>Anda menerima email ini karena Anda telah mengajukan permintaan untuk mereset kata sandi akun perpustakaan Lexora Anda.</p>
          <p style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" style="background-color: #185FA5; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">Reset Password Sekarang</a>
          </p>
          <p>Atau Anda dapat menyalin tautan berikut ke browser Anda:</p>
          <p style="word-break: break-all; color: #555; background-color: #f9f9f9; padding: 10px; border-radius: 4px;">${resetUrl}</p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
          <p style="font-size: 12px; color: #888;">Jika Anda tidak merasa mengajukan permintaan ini, silakan abaikan email ini secara aman.</p>
        </div>
      `;

      try {
        await sendEmail({
          email,
          subject: 'Lexora Library - Reset Password Request',
          message,
          html
        });
      } catch (mailError) {
        console.warn('⚠️ Gagal mengirim email reset password via SMTP:', mailError.message);
        console.log('🔗 [DEV ONLY] Link Reset Password:', resetUrl);
      }
    }
    
    // Always return success for security (don't reveal if email exists)
    res.json({
      success: true,
      message: 'Jika email terdaftar, instruksi reset password telah dikirim.'
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/reset-password
exports.resetPassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, message: 'Validasi gagal', errors: errors.array() });
    }

    const { email, password } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const [result] = await pool.query('UPDATE users SET password = ? WHERE email = ?', [hashedPassword, email]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Email tidak ditemukan.' });
    }

    res.json({ success: true, message: 'Password berhasil direset.' });
  } catch (error) {
    next(error);
  }
};
