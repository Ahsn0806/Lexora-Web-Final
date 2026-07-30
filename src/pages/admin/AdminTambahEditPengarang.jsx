import React, { useState } from 'react';

export default function AdminTambahEditPengarang({ setPage }) {
  const [nama, setNama] = useState('');
  const [asal, setAsal] = useState('');
  const [tglLahir, setTglLahir] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/authors", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          nama,
          asal,
          tgl_lahir: tglLahir || null,
          bio: ''
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal menambahkan pengarang.");
      }

      setPage('admin-pengarang');
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Tambah Data Pengarang Buku</div>
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: '600px' }}>
        {error && (
          <div className="alert alert-danger border-0 rounded-3 text-center mb-3">
            <i className="bi bi-exclamation-circle me-2"></i> {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Nama Pengarang</label>
            <input type="text" className="form-control rounded-3" value={nama} onChange={(e) => setNama(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Kewarganegaraan / Asal</label>
            <input type="text" className="form-control rounded-3" value={asal} onChange={(e) => setAsal(e.target.value)} required />
          </div>
          <div className="mb-4">
            <label className="form-label text-muted fw-semibold">Tanggal Lahir</label>
            <input type="date" className="form-control rounded-3" value={tglLahir} onChange={(e) => setTglLahir(e.target.value)} required />
          </div>
          <div className="d-flex gap-2 justify-content-end">
            <button type="button" className="btn btn-light rounded-3 px-4 border" onClick={() => setPage('admin-pengarang')} disabled={loading}>Batal</button>
            <button type="submit" className="btn btn-lexora rounded-3 px-4" disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan Pengarang"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
