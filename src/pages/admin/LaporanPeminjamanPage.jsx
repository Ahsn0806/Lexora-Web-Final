import React, { useState, useEffect } from 'react';
import { db } from '../../data/mockData';

export default function LaporanPeminjamanPage({ setPage }) {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);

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
        if (response.ok) {
          setLoans(result.data || []);
        } else {
          setLoans(db.getLoans());
        }
      } catch (err) {
        setLoans(db.getLoans());
      } finally {
        setLoading(false);
      }
    }
    fetchLoans();
  }, []);

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data laporan...</p>
      </div>
    );
  }

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-3">Laporan Peminjaman per Periode</div>
      <p className="text-muted text-sm mb-4">Laporan rekapitulasi data sirkulasi bulanan untuk dianalisis manajemen perpustakaan.</p>
      
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
        <h5 className="fw-bold mb-3 text-primary">Periode Sirkulasi Mei 2026</h5>
        <div className="row g-3 text-center">
          <div className="col-6 col-md-3 bg-light p-3 rounded-4"><h3 className="fw-bold text-dark">{loans.length}</h3><small className="text-muted">Total Sirkulasi</small></div>
          <div className="col-6 col-md-3 bg-light p-3 rounded-4"><h3 className="fw-bold text-success">{loans.filter(x => x.status === 'kembali').length}</h3><small className="text-muted">Sukses Kembali</small></div>
          <div className="col-6 col-md-3 bg-light p-3 rounded-4"><h3 className="fw-bold text-warning">{loans.filter(x => x.status === 'aktif').length}</h3><small className="text-muted">Sedang Dibawa</small></div>
          <div className="col-6 col-md-3 bg-light p-3 rounded-4"><h3 className="fw-bold text-danger">{loans.filter(x => x.status === 'terlambat').length}</h3><small className="text-muted">Terlambat</small></div>
        </div>
      </div>
      <button className="btn btn-lexora rounded-3" onClick={() => setPage('cetak-export')}><i className="bi bi-printer me-1"></i> Buka Preview Cetak</button>
    </main>
  );
}
