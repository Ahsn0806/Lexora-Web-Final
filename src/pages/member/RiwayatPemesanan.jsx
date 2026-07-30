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

export default function RiwayatPemesanan({ setPage }) {
  const user = getActiveUser();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchReservations() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/reservations/my", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat reservasi.");
        }
        setReservations(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (user.nim) {
      fetchReservations();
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
        <p className="mt-2 text-muted">Memuat reservasi...</p>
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
      <div className="page-label mb-3">Riwayat Reservasi / Pemesanan</div>
      <p className="text-muted text-sm mb-4">Daftar buku cadangan / antrean reservasi yang Anda lakukan karena buku sedang kosong.</p>
      
      <div className="card border-0 shadow-sm rounded-4 p-0 bg-white">
        <div className="table-responsive">
          <table className="table lexora-table mb-0">
            <thead>
              <tr>
                <th>Judul Buku</th>
                <th>Tanggal Reservasi</th>
                <th>Nomor Antrean</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map(r => (
                <tr key={r.id}>
                  <td className="fw-semibold text-dark">{r.judul_buku}</td>
                  <td>{formatDate(r.tgl_pesan)}</td>
                  <td>
                    <span className="badge bg-dark rounded-pill">Antrean #{r.antrean}</span>
                  </td>
                  <td>
                    <span className={`badge rounded-pill ${r.status === 'dikonfirmasi' ? 'bg-success-subtle text-success' : 'bg-warning-subtle text-warning'}`}>
                      {r.status === 'dikonfirmasi' ? 'Siap Diambil' : 'Menunggu Stok'}
                    </span>
                  </td>
                </tr>
              ))}
              {reservations.length === 0 && (
                <tr><td colSpan="4" className="text-center text-muted py-4">Anda tidak memiliki antrean reservasi aktif.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
