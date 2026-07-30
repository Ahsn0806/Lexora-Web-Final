import React, { useState, useEffect } from 'react';

export default function AdminNonaktifkanAnggota({ setPage, selectedNim }) {
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchMember() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:5000/api/users/${selectedNim}`, {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat profil anggota.");
        }
        setMember(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (selectedNim) {
      fetchMember();
    } else {
      setError("NIM tidak valid.");
      setLoading(false);
    }
  }, [selectedNim]);

  const handleToggleStatus = async () => {
    setError('');
    setActionLoading(true);
    try {
      const token = localStorage.getItem("token");
      const targetStatus = member.status === 'aktif' ? 'nonaktif' : 'aktif';
      
      const response = await fetch(`http://localhost:5000/api/users/${selectedNim}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: targetStatus })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal mengubah status anggota.");
      }

      setPage('kelola-anggota');
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data anggota...</p>
      </div>
    );
  }

  if (error || !member) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-danger border-0 rounded-3 text-center mb-3">
          <i className="bi bi-exclamation-circle me-2"></i> {error || "Data anggota tidak ditemukan."}
        </div>
        <button className="btn btn-lexora mx-auto d-block" onClick={() => setPage('kelola-anggota')}>
          Kembali ke Daftar Anggota
        </button>
      </div>
    );
  }

  const isAktif = member.status === 'aktif';

  return (
    <main className="container-fluid py-4 d-flex justify-content-center">
      <div className="card border-0 shadow-lg rounded-4 p-5 text-center bg-white" style={{ maxWidth: '450px' }}>
        <div className="mb-3">
          <div className={`d-inline-flex align-items-center justify-content-center ${isAktif ? 'bg-danger-subtle text-danger' : 'bg-success-subtle text-success'} rounded-circle`} style={{ width: '80px', height: '80px' }}>
            <i className={`bi ${isAktif ? 'bi-person-x-fill' : 'bi-person-check-fill'} fs-1`}></i>
          </div>
        </div>
        <h4 className="fw-bold mb-2 text-dark">{isAktif ? "Nonaktifkan Anggota?" : "Aktifkan Anggota?"}</h4>
        <p className="text-muted text-sm mb-4">
          Apakah Anda yakin ingin {isAktif ? "menonaktifkan" : "mengaktifkan kembali"} akun anggota <strong>{member.nama}</strong> ({member.nim})? 
          {isAktif 
            ? " Anggota ini tidak akan bisa meminjam buku fisik maupun memesan online." 
            : " Anggota ini akan dapat kembali meminjam buku fisik dan memesan online."}
        </p>
        <div className="d-grid gap-2">
          <button 
            className={`btn ${isAktif ? 'btn-danger' : 'btn-success'} py-2 rounded-3`} 
            onClick={handleToggleStatus} 
            disabled={actionLoading}
          >
            {actionLoading ? "Memproses..." : (isAktif ? "Ya, Nonaktifkan" : "Ya, Aktifkan")}
          </button>
          <button 
            className="btn btn-light py-2 rounded-3 border" 
            onClick={() => setPage('kelola-anggota')} 
            disabled={actionLoading}
          >
            Batal
          </button>
        </div>
      </div>
    </main>
  );
}
