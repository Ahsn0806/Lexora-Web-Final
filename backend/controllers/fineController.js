const { pool } = require('../database/connection');

// GET /api/fines - List all fines (Admin only)
exports.getAll = async (req, res, next) => {
  try {
    const { nim, status } = req.query;
    let query = 'SELECT * FROM fines';
    const conditions = [];
    const params = [];

    if (nim) {
      conditions.push('nim = ?');
      params.push(nim);
    }
    if (status) {
      conditions.push('status = ?');
      params.push(status);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY created_at DESC';

    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// GET /api/fines/my - Fines of the logged-in member
exports.getMyFines = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM fines WHERE nim = ? ORDER BY created_at DESC',
      [req.user.nim]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/fines/:id/pay - Pay fine (Admin only)
exports.payFine = async (req, res, next) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const fineId = req.params.id;

    // 1. Fetch fine details
    const [fines] = await connection.query('SELECT nim, jumlah, status FROM fines WHERE id = ?', [fineId]);
    if (fines.length === 0) {
      return res.status(404).json({ success: false, message: 'Denda tidak ditemukan.' });
    }
    const fine = fines[0];

    if (fine.status === 'lunas') {
      return res.status(400).json({ success: false, message: 'Denda sudah lunas dibayar.' });
    }

    // 2. Mark fine as paid
    await connection.query('UPDATE fines SET status = "lunas" WHERE id = ?', [fineId]);

    // 3. Deduct fine amount from user's accumulated fines in users table
    await connection.query(
      'UPDATE users SET denda_sirkulasi = GREATEST(0, denda_sirkulasi - ?) WHERE nim = ?',
      [fine.jumlah, fine.nim]
    );

    await connection.commit();
    res.json({ success: true, message: 'Pembayaran denda berhasil diproses.', data: { fine_id: fineId, status: 'lunas' } });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
