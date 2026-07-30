const { pool } = require('../database/connection');

// GET /api/announcements - List all announcements
exports.getAll = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM announcements ORDER BY created_at DESC');
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// POST /api/announcements - Create announcement (Admin only)
exports.create = async (req, res, next) => {
  try {
    const { judul, isi, kategori } = req.body;
    const tgl = new Date().toISOString().split('T')[0];
    
    const [result] = await pool.query(
      'INSERT INTO announcements (judul, isi, tgl, kategori) VALUES (?, ?, ?, ?)',
      [judul, isi, tgl, kategori || 'Pengumuman Resmi']
    );
    
    res.status(201).json({ success: true, message: 'Pengumuman berhasil ditambahkan.', data: { id: result.insertId } });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/announcements/:id - Delete announcement (Admin only)
exports.delete = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM announcements WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Pengumuman tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Pengumuman berhasil dihapus.' });
  } catch (error) {
    next(error);
  }
};
