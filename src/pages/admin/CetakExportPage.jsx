import React, { useState, useEffect } from 'react';
import { db } from '../../data/mockData';

export default function CetakExportPage({ setPage }) {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchLoans() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/loans", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat data sirkulasi.");
        }
        setLoans(result.data || []);
      } catch (err) {
        setError(err.message);
        // Fallback to mock data if connection fails
        setLoans(db.getLoans());
      } finally {
        setLoading(false);
      }
    }
    fetchLoans();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Mempersiapkan pratinjau cetak...</p>
      </div>
    );
  }

  return (
    <main className="container-fluid py-4 bg-white rounded-4 shadow-sm p-5" style={{ maxWidth: '850px', margin: '20px auto' }}>
      {error && (
        <div className="alert alert-warning border-0 rounded-3 text-sm py-2 mb-4 d-print-none">
          <i className="bi bi-info-circle me-1" /> {error} (Memuat data cadangan lokal).
        </div>
      )}
      
      <div className="text-center mb-5">
        <h3 className="fw-bold mb-1">LAPORAN SIRKULASI PERPUSTAKAAN LEXORA</h3>
        <p className="text-muted mb-0">Gedung Perpustakaan Rektorat Lt. 2, Jalan Pendidikan Raya No. 45</p>
        <hr className="border-2 border-dark" />
      </div>
      
      <div className="table-responsive mb-5">
        <table className="table table-bordered text-sm align-middle">
          <thead className="table-light text-center">
            <tr>
              <th>ID</th>
              <th>Nama Anggota</th>
              <th>NIM</th>
              <th>Judul Buku</th>
              <th>Tanggal Pinjam</th>
              <th>Tanggal Tenggat</th>
            </tr>
          </thead>
          <tbody>
            {loans.map(l => (
              <tr key={l.id}>
                <td className="text-center">{l.id}</td>
                <td><strong>{l.nama_anggota || l.namaAnggota}</strong></td>
                <td className="text-center">{l.nim}</td>
                <td>{l.judul_buku || l.judulBuku}</td>
                <td className="text-center">{formatDate(l.tgl_pinjam || l.tglPinjam)}</td>
                <td className="text-center">{formatDate(l.tgl_tenggat || l.tglTenggat)}</td>
              </tr>
            ))}
            {loans.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-muted py-4">Tidak ada data transaksi sirkulasi.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <div className="text-end text-sm">
        <p className="mb-5">Mengetahui,<br />Kepala Perpustakaan Lexora</p>
        <p className="fw-bold mb-0">Adolf Hitler, M.Hum</p>
        <small className="text-muted">NIP. 19780412 200501 2 002</small>
      </div>
      
      <div className="d-flex gap-2 justify-content-end mt-5 d-print-none">
        <button className="btn btn-light border rounded-3" onClick={() => setPage('laporan-peminjaman')}>Kembali</button>
        <button className="btn btn-primary rounded-3" onClick={() => window.print()}><i className="bi bi-printer me-1"></i> Cetak Sekarang</button>
      </div>
    </main>
  );
}
