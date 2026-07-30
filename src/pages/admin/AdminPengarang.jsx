import React, { useState, useEffect } from 'react';

export default function AdminPengarang({ setPage }) {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchAuthors() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/authors", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat daftar pengarang.");
        }
        setAuthors(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAuthors();
  }, []);

  const handleDelete = async (id, nama) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus pengarang "${nama}"?`)) return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/authors/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal menghapus pengarang.");
      }
      setAuthors(prev => prev.filter(a => a.id !== id));
      alert("Pengarang berhasil dihapus.");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat pengarang...</p>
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
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="page-label mb-0">Manajemen Pengarang</div>
        <button className="btn btn-lexora btn-lexora-sm rounded-3" onClick={() => setPage('admin-tambah-edit-pengarang')}>
          <i className="bi bi-plus-lg me-1"></i> Tambah Pengarang
        </button>
      </div>
      <div className="card border-0 shadow-sm rounded-4 p-0 bg-white">
        <table className="table lexora-table mb-0">
          <thead><tr><th>Nama Pengarang</th><th>Asal</th><th>Tanggal Lahir</th><th className="text-end pe-4">Aksi</th></tr></thead>
          <tbody>
            {authors.map(a => (
              <tr key={a.id}>
                <td><strong>{a.nama}</strong></td>
                <td>{a.asal}</td>
                <td>{a.tgl_lahir || "-"}</td>
                <td className="text-end pe-4">
                  <button className="btn btn-danger btn-sm rounded-3 py-1 px-2 text-xs" onClick={() => handleDelete(a.id, a.nama)}>
                    <i className="bi bi-trash me-1"></i> Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
