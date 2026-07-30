import React, { useState, useEffect } from 'react';
import { formatDate } from '../../utils/format';

const getActiveUser = () => {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    try {
      return JSON.parse(storedUser);
    } catch (e) {
      // fallback
    }
  }
  return { nama: "Anggota", nim: "" };
};

export default function PeminjamanAktif({ setPage }) {
  const user = getActiveUser();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchActiveLoans() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/loans/active", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat peminjaman aktif.");
        }
        setLoans(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (user.nim) {
      fetchActiveLoans();
    } else {
      setLoading(false);
    }
  }, [user.nim]);

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat peminjaman...</p>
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
      <div className="page-label mb-3">Status Peminjaman Aktif</div>
      <p className="text-muted text-sm mb-4">Daftar buku yang saat ini sedang Anda bawa. Harap perhatikan tanggal tenggat pengembalian.</p>
      
      <div className="row g-3">
        {loans.map(l => {
          const isOverdue = new Date(l.tgl_tenggat) < new Date();
          return (
            <div key={l.id} className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm rounded-4 p-4 bg-white position-relative overflow-hidden">
                <div className={`position-absolute top-0 end-0 p-2 text-xs fw-semibold ${isOverdue ? 'bg-danger text-white' : 'bg-primary text-white'}`}>
                  {isOverdue ? 'TERLAMBAT' : 'AKTIF'}
                </div>
                <h5 className="fw-bold text-dark mb-1 text-truncate pe-5">{l.judul_buku}</h5>
                <small className="text-muted mb-3 d-block">ID Pinjam: {l.id}</small>
                
                <hr className="my-2" />
                
                <div className="d-flex justify-content-between text-sm mb-2">
                  <span className="text-muted">Tanggal Pinjam:</span>
                  <span className="fw-semibold">{formatDate(l.tgl_pinjam)}</span>
                </div>
                <div className="d-flex justify-content-between text-sm mb-3">
                  <span className="text-muted">Tenggat Kembali:</span>
                  <span className={`fw-semibold ${isOverdue ? 'text-danger fw-bold' : 'text-primary'}`}>{formatDate(l.tgl_tenggat)}</span>
                </div>
                
                {l.denda > 0 && (
                  <div className="bg-danger-subtle text-danger p-2 rounded-3 text-xs mb-3 fw-semibold">
                    <i className="bi bi-wallet2 me-1"></i> Terakumulasi Denda: Rp {l.denda.toLocaleString()}
                  </div>
                )}
                
                <button className="btn btn-light w-100 rounded-3 text-secondary border text-xs" onClick={() => setPage('aturan-denda')}>
                  Lihat Ketentuan Pengembalian
                </button>
              </div>
            </div>
          );
        })}
        {loans.length === 0 && (
          <div className="col-12 text-center text-muted py-5 bg-white rounded-4 shadow-sm">
            <i className="bi bi-journal-check fs-1 text-muted mb-2 d-block"></i>
            Anda tidak sedang meminjam buku apapun saat ini.
          </div>
        )}
      </div>
    </main>
  );
}
