import React, { useState, useEffect } from 'react';
import { db } from '../../data/mockData';

export default function AdminHapusBuku({ setPage, selectedBookId }) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  // Fetch book details on mount
  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await fetch(`http://localhost:5000/api/books/${selectedBookId}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.message || "Gagal mengambil data buku.");
        }
        setBook(data.data);
      } catch (err) {
        setError(err.message || "Terjadi kesalahan koneksi.");
      } finally {
        setLoading(false);
      }
    }
    if (selectedBookId) {
      fetchBook();
    }
  }, [selectedBookId]);

  const handleDelete = async () => {
    setError('');
    setDeleting(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/books/${selectedBookId}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Gagal menghapus buku.");
      }

      setPage('kelola-buku');
    } catch (err) {
      setError(err.message || "Terjadi kesalahan server.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <main className="container-fluid py-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data buku...</p>
      </main>
    );
  }

  return (
    <main className="container-fluid py-4 d-flex justify-content-center">
      <div className="card border-0 shadow-lg rounded-4 p-5 text-center bg-white" style={{ maxWidth: '450px', width: '100%' }}>
        {error && (
          <div className="alert alert-danger border-0 rounded-3 text-center mb-3">
            <i className="bi bi-exclamation-circle me-2"></i> {error}
          </div>
        )}
        
        <div className="mb-3">
          <div className="d-inline-flex align-items-center justify-content-center bg-danger-subtle text-danger rounded-circle" style={{ width: '80px', height: '80px' }}>
            <i className="bi bi-trash-fill fs-1"></i>
          </div>
        </div>
        <h4 className="fw-bold mb-2 text-dark">Hapus Buku dari Database?</h4>
        <p className="text-muted text-sm mb-4">Apakah Anda yakin ingin menghapus buku <strong>"{book ? book.judul : ''}"</strong> secara permanen dari inventaris perpustakaan Lexora?</p>
        
        <div className="d-grid gap-2">
          <button className="btn btn-danger py-2 rounded-3" onClick={handleDelete} disabled={deleting}>
            {deleting ? "Menghapus..." : "Ya, Hapus Buku"}
          </button>
          <button className="btn btn-light py-2 rounded-3 border" onClick={() => setPage('kelola-buku')} disabled={deleting}>Batal</button>
        </div>
      </div>
    </main>
  );
}
