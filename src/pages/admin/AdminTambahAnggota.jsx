import React, { useState } from 'react';

export default function AdminTambahAnggota({ setPage }) {
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [prodi, setProdi] = useState('');
  const [angkatan, setAngkatan] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          nim,
          nama,
          email,
          password,
          prodi,
          angkatan: Number(angkatan)
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal menambahkan anggota.");
      }

      setPage('kelola-anggota');
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Tambah Anggota Baru</div>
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
            <label className="form-label text-muted fw-semibold">NIM</label>
            <input type="text" className="form-control rounded-3" value={nim} onChange={(e) => setNim(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Email</label>
            <input type="email" className="form-control rounded-3" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Password</label>
            <input type="password" placeholder="••••••••" className="form-control rounded-3" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="row mb-4">
            <div className="col-md-6 mb-3">
              <label className="form-label text-muted fw-semibold">Prodi</label>
              <input type="text" className="form-control rounded-3" value={prodi} onChange={(e) => setProdi(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label text-muted fw-semibold">Angkatan</label>
              <input type="number" className="form-control rounded-3" value={angkatan} onChange={(e) => setAngkatan(e.target.value)} required />
            </div>
          </div>
          <div className="d-flex gap-2 justify-content-end">
            <button type="button" className="btn btn-light rounded-3 px-4 border" onClick={() => setPage('kelola-anggota')} disabled={loading}>Batal</button>
            <button type="submit" className="btn btn-lexora rounded-3 px-4" disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan Anggota"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
