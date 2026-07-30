import React, { useState, useEffect, useCallback } from 'react';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/format';

function KelolaPeminjamanPage({ setPage }) {
  const [loans, setLoans] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      
      // Fetch loans
      const loansRes = await fetch("http://localhost:5000/api/loans", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const loansData = await loansRes.json();
      if (!loansRes.ok) {
        throw new Error(loansData.message || "Gagal mengambil data peminjaman.");
      }

      // Fetch reservations
      const resRes = await fetch("http://localhost:5000/api/reservations", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const resData = await resRes.json();
      if (!resRes.ok) {
        throw new Error(resData.message || "Gagal mengambil data reservasi.");
      }

      setLoans(loansData.data || []);
      setReservations(resData.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const activeLoans = loans.filter(l => l.tgl_kembali === null);
  const pendingReservations = reservations.filter(r => r.status === 'menunggu');

  const handleApproveReservation = async (resId) => {
    const res = reservations.find(r => r.id === resId);
    if (!res) return;

    try {
      const token = localStorage.getItem("token");
      
      // 1. Confirm reservation
      const confirmRes = await fetch(`http://localhost:5000/api/reservations/${resId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'dikonfirmasi' })
      });
      const confirmData = await confirmRes.json();
      if (!confirmRes.ok) {
        throw new Error(confirmData.message || "Gagal mengonfirmasi reservasi.");
      }

      // 2. Create loan
      const loanRes = await fetch("http://localhost:5000/api/loans", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ nim: res.nim, book_id: res.book_id })
      });
      const loanData = await loanRes.json();
      if (!loanRes.ok) {
        throw new Error(loanData.message || "Gagal membuat transaksi peminjaman.");
      }

      fetchData();
    } catch (err) {
      alert(err.message || "Terjadi kesalahan.");
    }
  };

  const handleRejectReservation = async (resId) => {
    try {
      const token = localStorage.getItem("token");
      const confirmRes = await fetch(`http://localhost:5000/api/reservations/${resId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: 'ditolak' })
      });
      const confirmData = await confirmRes.json();
      if (!confirmRes.ok) {
        throw new Error(confirmData.message || "Gagal menolak reservasi.");
      }
      fetchData();
    } catch (err) {
      alert(err.message || "Terjadi kesalahan.");
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data sirkulasi...</p>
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

  return (
    <main className="container-fluid py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4">
        <div>
          <div className="page-label mb-1">Manajemen Sirkulasi Buku</div>
          <span className="badge rounded-pill bg-warning-subtle text-warning-emphasis px-3 py-1">
            {pendingReservations.length} Menunggu Persetujuan Reservasi
          </span>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-lexora btn-lexora-sm rounded-3" onClick={() => setPage('admin-pengembalian')}>
            <i className="bi bi-bookmark-check me-1"></i> Form Pengembalian
          </button>
          <button className="btn btn-light border btn-lexora-sm rounded-3 text-secondary" onClick={() => setPage('riwayat-peminjaman-selesai')}>
            <i className="bi bi-clock-history me-1"></i> Riwayat Sirkulasi
          </button>
        </div>
      </div>

      {/* SECTION 1: Antrean Reservasi Online Peminjam */}
      <div className="card border-0 shadow-sm rounded-4 mb-4 bg-white">
        <div className="card-header bg-transparent border-0 pt-4 px-4">
          <h5 className="fw-bold text-dark mb-0"><i className="bi bi-calendar-event text-primary me-2"></i> Reservasi Pending Member</h5>
        </div>
        <div className="card-body px-0 pb-0">
          <div className="table-responsive">
            <table className="table lexora-table mb-0">
              <thead><tr><th>Peminjam</th><th>Buku Pesanan</th><th>Tanggal Pengajuan</th><th>Aksi</th></tr></thead>
              <tbody>
                {pendingReservations.map(r => (
                  <tr key={r.id}>
                    <td><strong>{r.nama_anggota}</strong><br /><small className="text-muted">{r.nim}</small></td>
                    <td>{r.judul_buku}</td>
                    <td>{formatDate(r.tgl_pesan)}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-lexora btn-lexora-sm rounded-2 py-1" onClick={() => handleApproveReservation(r.id)}>Setujui</button>
                        <button className="btn btn-sm rounded-2 py-1 px-2 border-0 text-danger" style={{ background: '#fce8e8' }} onClick={() => handleRejectReservation(r.id)}>Tolak</button>
                      </div>
                    </td>
                  </tr>
                ))}
                {pendingReservations.length === 0 && (
                  <tr><td colSpan="4" className="text-center text-muted py-4">Tidak ada reservasi pending.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SECTION 2: Sirkulasi Buku Aktif saat ini */}
      <div className="card border-0 shadow-sm rounded-4 bg-white">
        <div className="card-header bg-transparent border-0 pt-4 px-4">
          <h5 className="fw-bold text-dark mb-0"><i className="bi bi-arrow-left-right text-success me-2"></i> Sirkulasi Buku Aktif</h5>
        </div>
        <div className="card-body px-0 pb-0">
          <div className="table-responsive">
            <table className="table lexora-table mb-0">
              <thead><tr><th>Peminjam</th><th>Buku Peminjaman</th><th>Tgl Pinjam</th><th>Tgl Tenggat</th><th>Status</th></tr></thead>
              <tbody>
                {activeLoans.map(l => (
                  <tr key={l.id}>
                    <td><strong>{l.nama_anggota}</strong><br /><small className="text-muted">{l.nim}</small></td>
                    <td>{l.judul_buku}</td>
                    <td>{formatDate(l.tgl_pinjam)}</td>
                    <td className={new Date(l.tgl_tenggat) < new Date() ? "text-danger fw-bold" : ""}>{formatDate(l.tgl_tenggat)}</td>
                    <td><StatusBadge status={new Date(l.tgl_tenggat) < new Date() ? 'terlambat' : 'dipinjam'} /></td>
                  </tr>
                ))}
                {activeLoans.length === 0 && (
                  <tr><td colSpan="5" className="text-center text-muted py-4">Tidak ada sirkulasi aktif.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

export default KelolaPeminjamanPage;
