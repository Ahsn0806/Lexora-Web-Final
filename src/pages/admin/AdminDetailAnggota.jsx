import React, { useState, useEffect } from 'react';
import { formatDate } from '../../utils/format';

export default function AdminDetailAnggota({ setPage, selectedNim }) {
  const [member, setMember] = useState(null);
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const token = localStorage.getItem("token");
        
        // 1. Fetch member details
        const memberRes = await fetch(`http://localhost:5000/api/users/${selectedNim}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const memberData = await memberRes.json();
        if (!memberRes.ok) {
          throw new Error(memberData.message || "Gagal memuat profil anggota.");
        }
        setMember(memberData.data);

        // 2. Fetch member loans
        const loansRes = await fetch(`http://localhost:5000/api/loans?nim=${selectedNim}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const loansData = await loansRes.json();
        if (loansRes.ok) {
          setLoans(loansData.data || []);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (selectedNim) {
      loadData();
    } else {
      setError("NIM Anggota tidak ditemukan.");
      setLoading(false);
    }
  }, [selectedNim]);

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat profil...</p>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-danger border-0 rounded-3 text-center">
          <i className="bi bi-exclamation-circle me-2"></i> {error || "Data profil kosong."}
        </div>
        <button className="btn btn-lexora mx-auto d-block" onClick={() => setPage('kelola-anggota')}>Kembali ke Daftar Anggota</button>
      </div>
    );
  }

  return (
    <main className="container-fluid py-4">
      <button className="btn btn-link text-decoration-none text-muted mb-3 p-0" onClick={() => setPage('kelola-anggota')}>
        <i className="bi bi-arrow-left me-1"></i> Kembali ke Daftar Anggota
      </button>
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
        <h4 className="fw-bold mb-4">Profil Detail Anggota</h4>
        <div className="row g-4">
          <div className="col-md-3 text-center">
            <div className="user-avatar rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
              {member.avatar || member.nama.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase()}
            </div>
            <h5 className="fw-bold mb-1">{member.nama}</h5>
            <span className="badge bg-secondary-subtle text-secondary rounded-pill px-3 py-1">{member.nim}</span>
          </div>
          <div className="col-md-9 border-start ps-md-4">
            <h6 className="fw-bold mb-3">Informasi Akun</h6>
            <div className="row mb-4 text-muted text-sm">
              <div className="col-sm-6 mb-2"><strong>Email:</strong> {member.email}</div>
              <div className="col-sm-6 mb-2"><strong>Program Studi:</strong> {member.prodi || "-"}</div>
              <div className="col-sm-6 mb-2"><strong>Angkatan:</strong> {member.angkatan || "-"}</div>
              <div className="col-sm-6 mb-2"><strong>Status Keanggotaan:</strong> <span className={`badge ${member.status === 'aktif' ? 'bg-success' : 'bg-danger'}`}>{member.status}</span></div>
            </div>
            <h6 className="fw-bold mb-3">Histori Sirkulasi</h6>
            <div className="table-responsive">
              <table className="table table-striped table-sm text-sm">
                <thead><tr><th>ID</th><th>Judul Buku</th><th>Pinjam</th><th>Tenggat</th><th>Status</th></tr></thead>
                <tbody>
                  {loans.map(l => (
                    <tr key={l.id}>
                      <td>{l.id}</td>
                      <td>{l.judul_buku}</td>
                      <td>{formatDate(l.tgl_pinjam)}</td>
                      <td>{formatDate(l.tgl_tenggat)}</td>
                      <td><span className={`badge ${l.status === 'kembali' ? 'bg-success' : 'bg-warning'}`}>{l.status}</span></td>
                    </tr>
                  ))}
                  {loans.length === 0 && <tr><td colSpan="5" className="text-center text-muted">Belum ada transaksi peminjaman.</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
