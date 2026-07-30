import React, { useState, useEffect } from 'react';

export default function AdminEditAnggota({ setPage, selectedNim }) {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [prodi, setProdi] = useState('');
  const [angkatan, setAngkatan] = useState('');
  const [status, setStatus] = useState('aktif');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadMember() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`http://localhost:5000/api/users/${selectedNim}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat profil anggota.");
        }
        if (result.data) {
          setNama(result.data.nama || '');
          setEmail(result.data.email || '');
          setProdi(result.data.prodi || '');
          setAngkatan(result.data.angkatan || '');
          setStatus(result.data.status || 'aktif');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (selectedNim) {
      loadMember();
    } else {
      setError("NIM tidak valid.");
      setLoading(false);
    }
  }, [selectedNim]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/users/${selectedNim}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ nama, email, prodi, angkatan: Number(angkatan), status })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal mengupdate anggota.");
      }

      setPage('kelola-anggota');
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
    } finally {
      setSubmitting(false);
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

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Edit Data Anggota</div>
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: '600px' }}>
        {error && (
          <div className="alert alert-danger border-0 rounded-3 text-center mb-3">
            <i className="bi bi-exclamation-circle me-2"></i> {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Nama Lengkap</label>
            <input type="text" className="form-control rounded-3" value={nama} onChange={(e) => setNama(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Email</label>
            <input type="email" className="form-control rounded-3" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="row mb-3">
            <div className="col-md-6 mb-3">
              <label className="form-label text-muted fw-semibold">Program Studi</label>
              <input type="text" className="form-control rounded-3" value={prodi} onChange={(e) => setProdi(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label text-muted fw-semibold">Angkatan</label>
              <input type="number" className="form-control rounded-3" value={angkatan} onChange={(e) => setAngkatan(e.target.value)} required />
            </div>
          </div>
          <div className="mb-4">
            <label className="form-label text-muted fw-semibold">Status Akun</label>
            <select className="form-select rounded-3" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="aktif">Aktif</option>
              <option value="nonaktif">Nonaktif</option>
            </select>
          </div>
          <div className="d-flex gap-2 justify-content-end">
            <button type="button" className="btn btn-light rounded-3 px-4 border" onClick={() => setPage('kelola-anggota')} disabled={submitting}>Batal</button>
            <button type="submit" className="btn btn-lexora rounded-3 px-4" disabled={submitting}>
              {submitting ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
