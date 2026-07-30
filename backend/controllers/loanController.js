const { pool } = require('../database/connection');

// POST /api/loans - Create new borrowing (loan) transaction
exports.create = async (req, res, next) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const { nim, book_id } = req.body;

    // 1. Fetch user status & limits
    const [users] = await connection.query('SELECT nama, status, limit_pinjam, denda_sirkulasi FROM users WHERE nim = ?', [nim]);
    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'Anggota tidak ditemukan.' });
    }
    const user = users[0];

    if (user.status === 'nonaktif') {
      return res.status(400).json({ success: false, message: 'Status anggota nonaktif. Tidak bisa meminjam.' });
    }

    // 2. Check if user has active fines
    if (user.denda_sirkulasi > 0) {
      return res.status(400).json({ success: false, message: `Anggota memiliki denda aktif sebesar Rp ${user.denda_sirkulasi.toLocaleString()}. Harap lunasi terlebih dahulu.` });
    }

    // 3. Check active loan count of user
    const [activeLoans] = await connection.query('SELECT COUNT(id) as total FROM loans WHERE nim = ? AND status = "aktif"', [nim]);
    if (activeLoans[0].total >= user.limit_pinjam) {
      return res.status(400).json({ success: false, message: `Batas limit peminjaman tercapai (Maksimal ${user.limit_pinjam} buku).` });
    }

    // 4. Fetch book details and check stock
    const [books] = await connection.query('SELECT judul, stok, status FROM books WHERE id = ?', [book_id]);
    if (books.length === 0) {
      return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    }
    const book = books[0];

    if (book.stok <= 0) {
      return res.status(400).json({ success: false, message: 'Stok buku habis. Silakan lakukan reservasi.' });
    }

    // 5. Calculate default dates: tgl_pinjam = today, tgl_tenggat = today + 14 days (or from settings)
    const [settings] = await connection.query('SELECT max_hari_pinjam FROM settings WHERE id = 1');
    const maxDays = settings.length > 0 ? settings[0].max_hari_pinjam : 14;

    const tglPinjam = new Date();
    const tglTenggat = new Date();
    tglTenggat.setDate(tglPinjam.getDate() + maxDays);

    // Format dates to YYYY-MM-DD
    const formatDate = (date) => date.toISOString().split('T')[0];

    // 6. Insert loan record
    const [result] = await connection.query(
      `INSERT INTO loans (nim, nama_anggota, book_id, judul_buku, tgl_pinjam, tgl_tenggat, status) 
       VALUES (?, ?, ?, ?, ?, ?, 'aktif')`,
      [nim, user.nama, book_id, book.judul, formatDate(tglPinjam), formatDate(tglTenggat)]
    );

    // 7. Update book stock & status
    const newStock = book.stok - 1;
    const newStatus = newStock === 0 ? 'habis' : 'tersedia';
    await connection.query('UPDATE books SET stok = ?, status = ? WHERE id = ?', [newStock, newStatus, book_id]);

    await connection.commit();
    res.status(201).json({
      success: true,
      message: 'Transaksi peminjaman berhasil dibuat.',
      data: {
        loan_id: result.insertId,
        nim,
        judul_buku: book.judul,
        tgl_pinjam: formatDate(tglPinjam),
        tgl_tenggat: formatDate(tglTenggat)
      }
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};

// GET /api/loans - List all loans (Admin only)
exports.getAll = async (req, res, next) => {
  try {
    const { nim, status } = req.query;
    let query = 'SELECT * FROM loans';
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

// GET /api/loans/active - Active loans for currently logged-in member
exports.getActive = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM loans WHERE nim = ? AND status != "kembali" ORDER BY tgl_tenggat ASC',
      [req.user.nim]
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// PATCH /api/loans/:id/return - Process returning of a book
exports.returnBook = async (req, res, next) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const loanId = req.params.id;

    // 1. Fetch loan details
    const [loans] = await connection.query('SELECT * FROM loans WHERE id = ?', [loanId]);
    if (loans.length === 0) {
      return res.status(404).json({ success: false, message: 'Transaksi peminjaman tidak ditemukan.' });
    }
    const loan = loans[0];

    if (loan.status === 'kembali') {
      return res.status(400).json({ success: false, message: 'Buku sudah dikembalikan sebelumnya.' });
    }

    const tglKembali = new Date();
    const tglTenggat = new Date(loan.tgl_tenggat);
    const formatDate = (date) => date.toISOString().split('T')[0];

    // 2. Calculate fine if overdue
    let denda = 0;
    const diffTime = tglKembali - tglTenggat;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 0) {
      // Fetch fine rate per day from settings
      const [settings] = await connection.query('SELECT denda_per_hari FROM settings WHERE id = 1');
      const finePerDay = settings.length > 0 ? settings[0].denda_per_hari : 1000;
      denda = diffDays * finePerDay;
    }

    // 3. Update loan status
    await connection.query(
      'UPDATE loans SET tgl_kembali = ?, denda = ?, status = "kembali" WHERE id = ?',
      [formatDate(tglKembali), denda, loanId]
    );

    // 4. Update book stock
    const [books] = await connection.query('SELECT stok FROM books WHERE id = ?', [loan.book_id]);
    if (books.length > 0) {
      const newStock = books[0].stok + 1;
      await connection.query('UPDATE books SET stok = ?, status = "tersedia" WHERE id = ?', [newStock, loan.book_id]);
    }

    // 5. If there is a fine, insert into fines table and update users table denda_sirkulasi
    if (denda > 0) {
      await connection.query(
        `INSERT INTO fines (nim, nama_anggota, judul_buku, jumlah, status, tgl_denda) 
         VALUES (?, ?, ?, ?, 'belum-bayar', ?)`,
        [loan.nim, loan.nama_anggota, loan.judul_buku, denda, formatDate(tglKembali)]
      );

      await connection.query(
        'UPDATE users SET denda_sirkulasi = denda_sirkulasi + ? WHERE nim = ?',
        [denda, loan.nim]
      );
    }

    await connection.commit();
    res.json({
      success: true,
      message: 'Buku berhasil dikembalikan.',
      data: {
        loan_id: loanId,
        tgl_kembali: formatDate(tglKembali),
        denda,
        status: 'kembali'
      }
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};

// GET /api/loans/due-soon - Get loans expiring in <= 3 days (Admin notification)
exports.getDueSoon = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM loans 
       WHERE status = "aktif" AND tgl_tenggat BETWEEN CURRENT_DATE AND DATE_ADD(CURRENT_DATE, INTERVAL 3 DAY) 
       ORDER BY tgl_tenggat ASC`
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};
