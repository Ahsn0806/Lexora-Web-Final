const { pool } = require('../database/connection');

// GET /api/authors - List all authors
exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM authors ORDER BY nama ASC');
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// POST /api/authors - Create author (Admin only)
exports.create = async (req, res, next) => {
  try {
    const { nama, asal, tgl_lahir, bio } = req.body;
    const [result] = await pool.query(
      'INSERT INTO authors (nama, asal, tgl_lahir, bio) VALUES (?, ?, ?, ?)',
      [nama, asal, tgl_lahir || null, bio]
    );
    res.status(201).json({ success: true, message: 'Pengarang berhasil ditambahkan.', data: { id: result.insertId } });
  } catch (error) {
    next(error);
  }
};

// PUT /api/authors/:id - Edit author (Admin only)
exports.update = async (req, res, next) => {
  try {
    const { nama, asal, tgl_lahir, bio } = req.body;
    const [result] = await pool.query(
      'UPDATE authors SET nama = ?, asal = ?, tgl_lahir = ?, bio = ? WHERE id = ?',
      [nama, asal, tgl_lahir || null, bio, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Pengarang tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Pengarang berhasil diupdate.' });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/authors/:id - Delete author (Admin only)
exports.delete = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM authors WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Pengarang tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Pengarang berhasil dihapus.' });
  } catch (error) {
    next(error);
  }
};
