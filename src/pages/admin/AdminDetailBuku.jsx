import React, { useState, useEffect } from 'react';
import { db } from '../../data/mockData';

export default function AdminDetailBuku({ setPage, selectedBookId }) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  if (error || !book) {
    return (
      <main className="container-fluid py-4">
        <div className="alert alert-danger text-center">
          <i className="bi bi-exclamation-circle me-2"></i> {error || "Buku tidak ditemukan."}
        </div>
        <button className="btn btn-link text-decoration-none text-muted mb-3 p-0" onClick={() => setPage('kelola-buku')}>
          <i className="bi bi-arrow-left me-1"></i> Kembali ke Daftar Buku
        </button>
      </main>
    );
  }

  return (
    <main className="container-fluid py-4">
      <button className="btn btn-link text-decoration-none text-muted mb-3 p-0" onClick={() => setPage('kelola-buku')}>
        <i className="bi bi-arrow-left me-1"></i> Kembali ke Daftar Buku
      </button>
      
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
        <h4 className="fw-bold mb-3">Detail Spesifikasi Buku (Admin View)</h4>
        <div className="row g-4 text-muted text-sm">
          
          <div className="col-md-3 text-center">
            {/* Book Cover */}
            <div className="rounded bg-light shadow-sm overflow-hidden d-flex align-items-center justify-content-center" style={{ height: '220px' }}>
              {book.cover && book.cover.startsWith('#') ? (
                <div className="w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: book.cover }}>
                  <i className="bi bi-journal-bookmark text-primary" style={{ fontSize: '4rem' }}></i>
                </div>
              ) : (
                <img 
                  src={`http://localhost:5000/uploads/${book.cover}`} 
                  alt={book.judul} 
                  className="w-100 h-100" 
                  style={{ objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.parentNode.innerHTML = `<div class="w-100 h-100 d-flex align-items-center justify-content-center" style="background:#e8edf5"><i class="bi bi-book text-primary" style="font-size:3.5rem"></i></div>`;
                  }}
                />
              )}
            </div>
            <h5 className="fw-bold text-dark mt-3">{book.judul}</h5>
          </div>

          <div className="col-md-9 border-start ps-md-4">
            <div className="row mb-3">
              <div className="col-sm-6 mb-2"><strong>Pengarang:</strong> {book.pengarang}</div>
              <div className="col-sm-6 mb-2"><strong>Penerbit:</strong> {book.penerbit}</div>
              <div className="col-sm-6 mb-2"><strong>Kategori:</strong> {book.kategori}</div>
              <div className="col-sm-6 mb-2"><strong>ISBN:</strong> {book.isbn}</div>
              <div className="col-sm-6 mb-2"><strong>Jumlah Stok Fisik:</strong> {book.stok} unit</div>
              <div className="col-sm-6 mb-2"><strong>Lokasi Rak Penyimpanan:</strong> <span className="badge bg-dark">{book.rak || 'Belum diatur'}</span></div>
            </div>
            <hr />
            <h6 className="fw-bold text-dark mb-2">Sinopsis Buku</h6>
            <p className="text-muted text-xs leading-relaxed">{book.deskripsi || 'Tidak ada deskripsi sinopsis.'}</p>
          </div>

        </div>
      </div>
    </main>
  );
}
