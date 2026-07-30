const { pool } = require('../database/connection');

// GET /api/books - Get all books with search & filter
exports.getAll = async (req, res, next) => {
  try {
    const { search, kategori, pengarang, penerbit, sort } = req.query;
    let query = 'SELECT * FROM books';
    const conditions = [];
    const params = [];

    if (search) {
      conditions.push('(judul LIKE ? OR pengarang LIKE ? OR isbn LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (kategori) {
      conditions.push('kategori = ?');
      params.push(kategori);
    }
    if (pengarang) {
      conditions.push('pengarang LIKE ?');
      params.push(`%${pengarang}%`);
    }
    if (penerbit) {
      conditions.push('penerbit LIKE ?');
      params.push(`%${penerbit}%`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    if (sort === 'terbaru') {
      query += ' ORDER BY created_at DESC';
    } else {
      query += ' ORDER BY judul ASC';
    }

    const [rows] = await pool.query(query, params);
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// GET /api/books/:id - Detail book
exports.getById = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM books WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    }
    res.json({ success: true, data: rows[0] });
  } catch (error) {
    next(error);
  }
};

// GET /api/books/popular - Get popular books based on borrowing count
exports.getPopular = async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.*, COUNT(l.id) as total_pinjam 
       FROM books b LEFT JOIN loans l ON b.id = l.book_id 
       GROUP BY b.id ORDER BY total_pinjam DESC LIMIT 10`
    );
    res.json({ success: true, data: rows });
  } catch (error) {
    next(error);
  }
};

// POST /api/books - Create new book (Admin only)
exports.create = async (req, res, next) => {
  try {
    const { judul, pengarang, penerbit, kategori, stok, isbn, tahun, halaman, rak, deskripsi, cover, icon } = req.body;
    const status = stok > 0 ? 'tersedia' : 'habis';
    
    const [result] = await pool.query(
      'INSERT INTO books (judul, pengarang, penerbit, kategori, stok, status, cover, icon, isbn, tahun, halaman, rak, deskripsi) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [judul, pengarang, penerbit, kategori, stok || 0, status, cover || '#e8edf5', icon || 'bi-book', isbn, tahun, halaman, rak, deskripsi]
    );
    
    res.status(201).json({ success: true, message: 'Buku berhasil ditambahkan.', data: { id: result.insertId } });
  } catch (error) {
    next(error);
  }
};

// PUT /api/books/:id - Edit book (Admin only)
exports.update = async (req, res, next) => {
  try {
    const { judul, pengarang, penerbit, kategori, stok, isbn, tahun, halaman, rak, deskripsi, cover, icon } = req.body;
    const status = stok > 0 ? 'tersedia' : 'habis';
    
    const [result] = await pool.query(
      'UPDATE books SET judul=?, pengarang=?, penerbit=?, kategori=?, stok=?, status=?, cover=?, icon=?, isbn=?, tahun=?, halaman=?, rak=?, deskripsi=? WHERE id=?',
      [judul, pengarang, penerbit, kategori, stok, status, cover, icon, isbn, tahun, halaman, rak, deskripsi, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    }
    
    res.json({ success: true, message: 'Buku berhasil diupdate.' });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/books/:id - Delete book (Admin only)
exports.delete = async (req, res, next) => {
  try {
    const [result] = await pool.query('DELETE FROM books WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: 'Buku tidak ditemukan.' });
    }
    res.json({ success: true, message: 'Buku berhasil dihapus.' });
  } catch (error) {
    next(error);
  }
};
