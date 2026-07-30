import React, { useState, useEffect } from 'react';
import { formatDate } from '../../utils/format';

export default function RiwayatPeminjamanSelesai({ setPage }) {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchReturnedLoans() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/loans", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat riwayat sirkulasi.");
        }
        const returned = (result.data || []).filter(l => l.status === 'kembali' || l.tgl_kembali !== null);
        setLoans(returned);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchReturnedLoans();
  }, []);

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat riwayat...</p>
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
      <div className="page-label mb-3">Riwayat Peminjaman Selesai</div>
      <p className="text-muted text-sm mb-4">Log arsip seluruh transaksi sirkulasi buku perpustakaan Lexora yang telah berhasil dikembalikan.</p>
      <div className="card border-0 shadow-sm rounded-4 p-0 bg-white">
        <div className="table-responsive">
          <table className="table lexora-table mb-0">
            <thead>
              <tr><th>Peminjam</th><th>Buku</th><th>Tanggal Pinjam</th><th>Tanggal Kembali</th><th>Denda</th></tr>
            </thead>
            <tbody>
              {loans.map(l => (
                <tr key={l.id}>
                  <td><strong>{l.nama_anggota}</strong><br /><small className="text-muted">{l.nim}</small></td>
                  <td>{l.judul_buku}</td>
                  <td>{formatDate(l.tgl_pinjam)}</td>
                  <td><span className="badge bg-success rounded-pill">{formatDate(l.tgl_kembali)}</span></td>
                  <td>Rp {l.denda.toLocaleString()}</td>
                </tr>
              ))}
              {loans.length === 0 && (
                <tr><td colSpan="5" className="text-center text-muted py-4">Tidak ada riwayat pengembalian.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
