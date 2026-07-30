const { pool } = require('../database/connection');

// GET /api/categories - List all categories
exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY nama ASC');
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// POST /api/categories - Create category (Admin only)
exports.create = async (req, res, next) => {
  try {
    const { nama, rak } = req.body;
    const [result] = await pool.query('INSERT INTO categories (nama, rak) VALUES (?, ?)', [nama, rak || 'Rak -']);
    res.status(201).json({ success: true, message: 'Kategori berhasil ditambahkan.', data: { id: result.insertId, nama, rak } });
  } catch (error) {
    next(error);
  }
};

// PUT /api/categories/:id - Edit category (Admin only)
exports.update = async (req, res, next) => {
  try {
    const { nama, rak } = req.body;
    const [result] = await pool.query('UPDATE categories SET nama = ?, rak = ? WHERE id = ?', [nama, rak || 'Rak -', req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Kategori berhasil diupdate.' });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/categories/:id - Delete category (Admin only)
exports.delete = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Kategori berhasil dihapus.' });
  } catch (error) {
    next(error);
  }
};
