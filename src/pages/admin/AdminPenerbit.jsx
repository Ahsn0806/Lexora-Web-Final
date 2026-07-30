import React, { useState, useEffect } from 'react';

export default function AdminPenerbit({ setPage }) {
  const [publishers, setPublishers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchPublishers() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/publishers", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat daftar penerbit.");
        }
        setPublishers(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPublishers();
  }, []);

  const handleDelete = async (id, nama) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus penerbit "${nama}"?`)) return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/publishers/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal menghapus penerbit.");
      }
      setPublishers(prev => prev.filter(p => p.id !== id));
      alert("Penerbit berhasil dihapus.");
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
        <p className="mt-2 text-muted">Memuat penerbit...</p>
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
        <div className="page-label mb-0">Manajemen Penerbit</div>
        <button className="btn btn-lexora btn-lexora-sm rounded-3" onClick={() => setPage('admin-tambah-edit-penerbit')}>
          <i className="bi bi-plus-lg me-1"></i> Tambah Penerbit
        </button>
      </div>
      <div className="card border-0 shadow-sm rounded-4 p-0 bg-white">
        <table className="table lexora-table mb-0">
          <thead><tr><th>Nama Penerbit</th><th>Alamat Kantor</th><th>Kontak Telepon</th><th className="text-end pe-4">Aksi</th></tr></thead>
          <tbody>
            {publishers.map(p => (
              <tr key={p.id}>
                <td><strong>{p.nama}</strong></td>
                <td>{p.alamat}</td>
                <td>{p.telp}</td>
                <td className="text-end pe-4">
                  <button className="btn btn-danger btn-sm rounded-3 py-1 px-2 text-xs" onClick={() => handleDelete(p.id, p.nama)}>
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
