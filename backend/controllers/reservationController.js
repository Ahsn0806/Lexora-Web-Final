const { pool } = require('../database/connection');

// POST /api/reservations - Create a book reservation when out of stock
exports.create = async (req, res, next) => {
  try {
    const { book_id } = req.body;
    const nim = req.user.nim;

    // 1. Fetch user name
    const [users] = await pool.query('SELECT nama FROM users WHERE nim = ?', [nim]);
    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    }
    const user = users[0];

    // 2. Fetch book details
    const [books] = await pool.query('SELECT judul FROM books WHERE id = ?', [book_id]);
    if (books.length === 0) {
      return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    }
    const book = books[0];

    // 3. Calculate queue number (antrean) based on waiting reservations
    const [queues] = await pool.query(
      'SELECT COUNT(id) as total FROM reservations WHERE book_id = ? AND status = "menunggu"',
      [book_id]
    );
    const antrean = queues[0].total + 1;

    // 4. Insert reservation record
    const tglPesan = new Date().toISOString().split('T')[0];
    const [result] = await pool.query(
      `INSERT INTO reservations (nim, nama_anggota, book_id, judul_buku, tgl_pesan, antrean, status) 
       VALUES (?, ?, ?, ?, ?, ?, 'menunggu')`,
      [nim, user.nama, book_id, book.judul, tglPesan, antrean]
    );

    res.status(201).json({
      success: true,
      message: 'Reservasi buku berhasil diajukan.',
      data: {
        reservation_id: result.insertId,
        book_id,
        judul_buku: book.judul,
        antrean,
        status: 'menunggu'
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/reservations - List all reservations (Admin) or filter by nim
exports.getAll = async (req, res, next) => {
  try {
    const { nim, status } = req.query;
    let query = 'SELECT * FROM reservations';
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

// GET /api/reservations/my - Get reservations for logged-in member
exports.getMyReservations = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM reservations WHERE nim = ? ORDER BY created_at DESC',
      [req.user.nim]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/reservations/:id/status - Update reservation status (Admin only)
exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body; // 'menunggu', 'dikonfirmasi', 'ditolak'
    if (status !== 'menunggu' && status !== 'dikonfirmasi' && status !== 'ditolak') {
      return res.status(400).json({ success: false, message: 'Status tidak valid.' });
    }

    const [result] = await pool.query(
      'UPDATE reservations SET status = ? WHERE id = ?',
      [status, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Data reservasi tidak ditemukan.' });
    }

    res.json({ success: true, message: `Status reservasi berhasil diupdate menjadi ${status}.` });
  } catch (error) {
    next(error);
  }
};
