const { pool } = require('../database/connection');

// GET /api/settings - Get settings (Admin & Member)
exports.getSettings = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM settings WHERE id = 1');
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Settings not initialized.' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    next(error);
  }
};

// PUT /api/settings - Update settings (Admin only)
exports.updateSettings = async (req, res, next) => {
  try {
    const { nama_perpustakaan, denda_per_hari, max_hari_pinjam, limit_pinjam_buku, jam_buka, alamat, kontak } = req.body;
    
    await pool.query(
      `UPDATE settings SET 
        nama_perpustakaan = ?, 
        denda_per_hari = ?, 
        max_hari_pinjam = ?, 
        limit_pinjam_buku = ?, 
        jam_buka = ?, 
        alamat = ?, 
        kontak = ? 
       WHERE id = 1`,
      [nama_perpustakaan, denda_per_hari, max_hari_pinjam, limit_pinjam_buku, jam_buka, alamat, kontak]
    );

    res.json({ success: true, message: 'Pengaturan sistem berhasil diperbarui.' });
  } catch (error) {
    next(error);
  }
};
