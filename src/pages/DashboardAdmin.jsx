import React, { useState, useEffect } from 'react';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/format';

function DashboardAdmin() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchStats() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/dashboard/admin", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat statistik dashboard.");
        }
        setStats(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-danger border-0 rounded-3 text-center">
          <i className="bi bi-exclamation-circle me-2"></i> {error}
        </div>
      </div>
    );
  }

  const totalBooks = stats?.total_buku || 0;
  const totalMembers = stats?.total_anggota || 0;
  const activeLoans = stats?.peminjaman_aktif || 0;
  const unpaidFines = stats?.denda_belum_bayar || 0;
  const latestLoans = stats?.recent_loans || [];

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-2">Dashboard Admin</div>
      <p className="text-muted text-sm mb-4">Selamat datang kembali di Admin Panel Lexora. Berikut adalah ikhtisar real-time sirkulasi perpustakaan.</p>
      
      <div className="row g-3 mb-4">
        {[
          { icon:"bi-journal-bookmark", color:"#185FA5", val:totalBooks, lbl:"Total Buku" },
          { icon:"bi-people",           color:"#1a7a4a", val:totalMembers, lbl:"Total Anggota" },
          { icon:"bi-book-half",        color:"#c47d00", val:activeLoans,  lbl:"Sedang Dipinjam" },
          { icon:"bi-receipt",          color:"#9b2626", val:`Rp ${unpaidFines.toLocaleString('id-ID')}`,   lbl:"Denda Belum Bayar" },
        ].map((s,i) => (
          <div className="col-6 col-md-3" key={i}>
            <div className="stat-card h-100 d-flex flex-column justify-content-between border-0 shadow-sm bg-white">
              <div>
                <i className={`bi ${s.icon} stat-icon`} style={{color:s.color}} />
                <div className="stat-val mt-2">{s.val}</div>
              </div>
              <div className="stat-lbl mt-2 text-muted">{s.lbl}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm rounded-4 bg-white">
        <div className="card-body p-4">
          <h6 className="fw-bold mb-3 text-dark">
            <i className="bi bi-clock-history me-2 text-primary" /> Transaksi Sirkulasi Terbaru
          </h6>
          <div className="table-responsive">
            <table className="table lexora-table mb-0">
              <thead><tr><th>Anggota</th><th>Judul Buku</th><th>Tgl Pinjam</th><th>Jatuh Tempo</th><th>Status</th></tr></thead>
              <tbody>
                {latestLoans.map(l => (
                  <tr key={l.id}>
                    <td><strong>{l.nama_anggota}</strong><br /><small className="text-muted">{l.nim}</small></td>
                    <td style={{fontWeight:500}}>{l.judul_buku}</td>
                    <td>{formatDate(l.tgl_pinjam)}</td>
                    <td>{formatDate(l.tgl_tenggat)}</td>
                    <td>
                      <StatusBadge status={l.tgl_kembali !== null ? 'tersedia' : (new Date(l.tgl_tenggat) < new Date() ? 'terlambat' : 'dipinjam')} />
                    </td>
                  </tr>
                ))}
                {latestLoans.length === 0 && (
                  <tr><td colSpan="5" className="text-center text-muted py-4">Belum ada transaksi sirkulasi baru.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

export default DashboardAdmin;
