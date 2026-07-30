const { pool } = require('../database/connection');

// GET /api/publishers - List all publishers
exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM publishers ORDER BY nama ASC');
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// POST /api/publishers - Create publisher (Admin only)
exports.create = async (req, res, next) => {
  try {
    const { nama, alamat, email, telp } = req.body;
    const [result] = await pool.query(
      'INSERT INTO publishers (nama, alamat, email, telp) VALUES (?, ?, ?, ?)',
      [nama, alamat, email, telp]
    );
    res.status(201).json({ success: true, message: 'Penerbit berhasil ditambahkan.', data: { id: result.insertId } });
  } catch (error) {
    next(error);
  }
};

// PUT /api/publishers/:id - Edit publisher (Admin only)
exports.update = async (req, res, next) => {
  try {
    const { nama, alamat, email, telp } = req.body;
    const [result] = await pool.query(
      'UPDATE publishers SET nama = ?, alamat = ?, email = ?, telp = ? WHERE id = ?',
      [nama, alamat, email, telp, req.params.id]
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Penerbit tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Penerbit berhasil diupdate.' });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/publishers/:id - Delete publisher (Admin only)
exports.delete = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM publishers WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Penerbit tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Penerbit berhasil dihapus.' });
  } catch (error) {
    next(error);
  }
};
