import React, { useState, useEffect } from 'react';
import { formatDate } from '../../utils/format';

export default function NotifikasiJatuhTempo({ setPage }) {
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
    fetchActiveLoans();
  }, []);

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat peringatan jatuh tempo...</p>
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
      <div className="page-label mb-3">Pusat Peringatan Jatuh Tempo</div>
      <p className="text-muted text-sm mb-4">Pengingat sirkulasi otomatis untuk menghindari denda keterlambatan buku.</p>
      
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
        <h5 className="fw-bold mb-3 text-danger"><i className="bi bi-exclamation-octagon-fill me-2"></i> Peringatan Sirkulasi Aktif</h5>
        <div className="d-flex flex-column gap-3">
          {loans.map(l => {
            const targetDate = new Date(l.tgl_tenggat);
            const currentDate = new Date();
            targetDate.setHours(0,0,0,0);
            currentDate.setHours(0,0,0,0);
            const diffTime = targetDate - currentDate;
            const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            const isLate = daysLeft < 0;
            
            return (
              <div key={l.id} className={`p-3 rounded-4 d-flex justify-content-between align-items-center border-start border-4 ${isLate ? 'bg-danger-subtle border-danger' : 'bg-warning-subtle border-warning'}`}>
                <div>
                  <h6 className="fw-bold text-dark mb-1">{l.judul_buku}</h6>
                  <p className="text-xs text-muted mb-0">Tenggat pengembalian: <strong className="text-dark">{formatDate(l.tgl_tenggat)}</strong></p>
                </div>
                <div className="text-end">
                  {isLate ? (
                    <span className="badge bg-danger rounded-pill px-3 py-2 fw-semibold text-xs">Terlambat {Math.abs(daysLeft)} Hari</span>
                  ) : (
                    <span className="badge bg-warning text-dark rounded-pill px-3 py-2 fw-semibold text-xs">{daysLeft} Hari Tersisa</span>
                  )}
                </div>
              </div>
            );
          })}
          {loans.length === 0 && (
            <div className="text-center text-muted py-4">
              <i className="bi bi-shield-check fs-1 text-success mb-2 d-block"></i>
              Semua sirkulasi Anda aman. Tidak ada buku yang mendekati jatuh tempo.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
