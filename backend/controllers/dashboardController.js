const { pool } = require('../database/connection');

// GET /api/dashboard/admin - Dashboard stats for Admin
exports.getAdminStats = async (req, res, next) => {
  try {
    // 1. Total Books (Sum of stock)
    const [totalBooksResult] = await pool.query('SELECT SUM(stok) as total FROM books');
    const totalBooks = totalBooksResult[0].total || 0;

    // 2. Total Members
    const [totalMembersResult] = await pool.query('SELECT COUNT(id) as total FROM users WHERE role = "member"');
    const totalMembers = totalMembersResult[0].total || 0;

    // 3. Active Borrowings (status = active or overdue)
    const [activeLoansResult] = await pool.query('SELECT COUNT(id) as total FROM loans WHERE status IN ("aktif", "terlambat")');
    const activeLoans = activeLoansResult[0].total || 0;

    // 4. Unpaid Fines Total
    const [unpaidFinesResult] = await pool.query('SELECT SUM(jumlah) as total FROM fines WHERE status = "belum-bayar"');
    const unpaidFines = unpaidFinesResult[0].total || 0;

    // 5. Recent Loans (Last 5)
    const [recentLoans] = await pool.query('SELECT * FROM loans ORDER BY created_at DESC LIMIT 5');

    res.json({
      success: true,
      data: {
        total_buku: totalBooks,
        total_anggota: totalMembers,
        peminjaman_aktif: activeLoans,
        denda_belum_bayar: unpaidFines,
        recent_loans: recentLoans
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/dashboard/member - Dashboard stats for logged-in Member
exports.getMemberStats = async (req, res, next) => {
  try {
    const nim = req.user.nim;

    // 1. Active borrowings of this user
    const [activeLoansResult] = await pool.query('SELECT COUNT(id) as total FROM loans WHERE nim = ? AND status IN ("aktif", "terlambat")', [nim]);
    const activeLoans = activeLoansResult[0].total || 0;

    // 2. Total loan history of this user
    const [totalHistoryResult] = await pool.query('SELECT COUNT(id) as total FROM loans WHERE nim = ?', [nim]);
    const totalHistory = totalHistoryResult[0].total || 0;

    // 3. Current user accumulated fine
    const [userResult] = await pool.query('SELECT denda_sirkulasi FROM users WHERE nim = ?', [nim]);
    const totalFines = userResult.length > 0 ? userResult[0].denda_sirkulasi : 0;

    // 4. Recent loans of this user (Last 5)
    const [recentLoans] = await pool.query('SELECT * FROM loans WHERE nim = ? ORDER BY created_at DESC LIMIT 5', [nim]);

    res.json({
      success: true,
      data: {
        peminjaman_aktif: activeLoans,
        total_riwayat: totalHistory,
        total_denda: totalFines,
        recent_loans: recentLoans
      }
    });
  } catch (error) {
    next(error);
  }
};
