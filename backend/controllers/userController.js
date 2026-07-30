const bcrypt = require('bcryptjs');
const { pool } = require('../database/connection');

// GET /api/users - List all members (Admin only)
exports.getAll = async (req, res, next) => {
  try {
    const { status } = req.query;
    let query = 'SELECT id, nim, nama, email, role, prodi, angkatan, status, limit_pinjam, denda_sirkulasi, avatar, tgl_bergabung FROM users WHERE role = "member"';
    const params = [];
    
    if (status) {
      query += ' AND status = ?';
      params.push(status);
    }
    
    query += ' ORDER BY nama ASC';
    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// GET /api/users/:nim - Detail member
exports.getByNim = async (req, res, next) => {
  try {
    const [users] = await pool.query(
      'SELECT id, nim, nama, email, role, prodi, angkatan, status, limit_pinjam, denda_sirkulasi, avatar, tgl_bergabung FROM users WHERE nim = ?',
      [req.params.nim]
    );
    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    }
    res.json({ success: true, data: users[0] });
  } catch (error) {
    next(error);
  }
};

// POST /api/users - Create new member (Admin only)
exports.create = async (req, res, next) => {
  try {
    const { nim, nama, email, password, prodi, angkatan } = req.body;
    
    // Check if email or NIM already exists
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ? OR nim = ?', [email, nim]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: 'Email atau NIM sudah terdaftar.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password || 'password123', salt);
    const avatar = nama.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

    const [result] = await pool.query(
      'INSERT INTO users (nim, nama, email, password, role, prodi, angkatan, avatar) VALUES (?, ?, ?, ?, "member", ?, ?, ?)',
      [nim, nama, email, hashedPassword, prodi, angkatan, avatar]
    );

    res.status(201).json({ 
      success: true, 
      message: 'Anggota berhasil ditambahkan.', 
      data: { id: result.insertId, nim, nama } 
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/:nim - Edit member (Admin only)
exports.update = async (req, res, next) => {
  try {
    const { nama, email, prodi, angkatan, status } = req.body;
    const [result] = await pool.query(
      'UPDATE users SET nama = ?, email = ?, prodi = ?, angkatan = ?, status = ? WHERE nim = ? AND role = "member"',
      [nama, email, prodi, angkatan, status, req.params.nim]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Data anggota berhasil diupdate.' });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/users/:nim/status - Toggle active/nonactive status (Admin only)
exports.toggleStatus = async (req, res, next) => {
  try {
    const { status } = req.body; // 'aktif' or 'nonaktif'
    if (status !== 'aktif' && status !== 'nonaktif') {
      return res.status(400).json({ success: false, message: 'Status tidak valid.' });
    }

    const [result] = await pool.query(
      'UPDATE users SET status = ? WHERE nim = ? AND role = "member"', 
      [status, req.params.nim]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    }
    res.json({ success: true, message: `Status anggota berhasil diubah menjadi ${status}.` });
  } catch (error) {
    next(error);
  }
};

// PUT /api/users/profile/me - Edit own profile & password (Member & Admin)
exports.updateProfile = async (req, res, next) => {
  try {
    const { nama, email, prodi, angkatan, oldPassword, newPassword } = req.body;
    
    // Check if new password is sent
    if (newPassword) {
      if (!oldPassword) {
        return res.status(400).json({ success: false, message: 'Password lama wajib diisi untuk mengubah password.' });
      }
      
      // Fetch password from database
      const [users] = await pool.query('SELECT password FROM users WHERE id = ?', [req.user.id]);
      const user = users[0];
      
      // Compare old password
      const isMatch = await bcrypt.compare(oldPassword, user.password);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Password lama salah.' });
      }
      
      // Hash new password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(newPassword, salt);
      
      // Update with password
      await pool.query(
        'UPDATE users SET nama = ?, email = ?, prodi = ?, angkatan = ?, password = ? WHERE id = ?',
        [nama, email, prodi, angkatan, hashedPassword, req.user.id]
      );
    } else {
      // Update without password
      await pool.query(
        'UPDATE users SET nama = ?, email = ?, prodi = ?, angkatan = ? WHERE id = ?',
        [nama, email, prodi, angkatan, req.user.id]
      );
    }

    // Get updated user details
    const [updatedUsers] = await pool.query(
      'SELECT id, nim, nama, email, role, prodi, angkatan, status, limit_pinjam, denda_sirkulasi, avatar, tgl_bergabung FROM users WHERE id = ?',
      [req.user.id]
    );

    res.json({ 
      success: true, 
      message: 'Profil berhasil diupdate.', 
      data: updatedUsers[0] 
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/users/:nim - Hapus anggota (Admin only)
exports.delete = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM users WHERE nim = ? AND role = "member"', [req.params.nim]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Anggota berhasil dihapus.' });
  } catch (error) {
    next(error);
  }
};
