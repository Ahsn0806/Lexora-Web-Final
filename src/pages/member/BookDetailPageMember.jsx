import React, { useState, useEffect } from 'react';
import { db } from '../../data/mockData';

export default function BookDetailPageMember({ setPage, selectedBookId, setSelectedBook }) {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  useEffect(() => {
    async function fetchBook() {
      try {
        const response = await fetch(`http://localhost:5000/api/books/${selectedBookId}`);
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Gagal mengambil data detail buku.");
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

  const handlePesan = () => {
    setSelectedBook(book.id);
    setPage('form-pemesanan');
  };

  if (loading) {
    return (
      <main className="container-fluid py-4 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat detail buku...</p>
      </main>
    );
  }

  if (error || !book) {
    return (
      <main className="container-fluid py-4">
        <div className="alert alert-danger text-center">
          <i className="bi bi-exclamation-circle me-2"></i> {error || "Buku tidak ditemukan."}
        </div>
        <button className="btn btn-link text-decoration-none text-muted mb-3 p-0" onClick={() => setPage('katalog-buku')}>
          <i className="bi bi-arrow-left me-1"></i> Kembali ke Katalog
        </button>
      </main>
    );
  }

  return (
    <main className="container-fluid py-4">
      <button className="btn btn-link text-decoration-none text-muted mb-3 p-0" onClick={() => setPage('katalog-buku')}>
        <i className="bi bi-arrow-left me-1"></i> Kembali ke Katalog
      </button>
      
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
        <div className="row g-4">
          
          <div className="col-md-4 col-lg-3">
            {/* Book Cover */}
            <div className="rounded-4 overflow-hidden d-flex align-items-center justify-content-center shadow-sm" style={{ height: '350px', background: book.cover && book.cover.startsWith('#') ? book.cover : '#f8f9fa' }}>
              {book.cover && book.cover.startsWith('#') ? (
                <div className="text-center">
                  <i className={`bi ${book.icon || 'bi-book'} text-primary`} style={{ fontSize: '5rem' }}></i>
                  <div className="mt-2 fw-semibold text-muted">{book.kategori}</div>
                </div>
              ) : (
                <img 
                  src={`http://localhost:5000/uploads/${book.cover}`} 
                  alt={book.judul} 
                  className="w-100 h-100" 
                  style={{ objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.parentNode.innerHTML = `<div class="text-center"><i class="bi bi-book text-primary" style="font-size:5rem"></i><div class="mt-2 fw-semibold text-muted">${book.kategori}</div></div>`;
                  }}
                />
              )}
            </div>
          </div>

          <div className="col-md-8 col-lg-9">
            <div className="d-flex align-items-start justify-content-between mb-2">
              <div>
                <h2 className="fw-bold text-dark mb-1">{book.judul}</h2>
                <h5 className="text-muted fw-normal mb-3">Oleh: <span className="fw-semibold text-primary">{book.pengarang}</span></h5>
              </div>
              <span className={`badge px-3 py-2 rounded-pill ${book.stok > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                {book.stok > 0 ? `Tersedia (${book.stok} Eks)` : 'Kosong / Reservasi'}
              </span>
            </div>
            
            <table className="table table-borderless text-sm mb-4" style={{ maxWidth: '500px' }}>
              <tbody>
                <tr><td className="text-muted ps-0 py-1" style={{ width: '120px' }}>ISBN</td><td className="fw-semibold py-1">{book.isbn || '978-X-XX-XXXX-X'}</td></tr>
                <tr><td className="text-muted ps-0 py-1">Penerbit</td><td className="fw-semibold py-1">{book.penerbit}</td></tr>
                <tr><td className="text-muted ps-0 py-1">Tahun Terbit</td><td className="fw-semibold py-1">{book.tahun || '2020'}</td></tr>
                <tr><td className="text-muted ps-0 py-1">Halaman</td><td className="fw-semibold py-1">{book.halaman || '350'} Halaman</td></tr>
                <tr><td className="text-muted ps-0 py-1">Rak Penyimpanan</td><td className="fw-semibold py-1"><span className="badge bg-dark rounded-pill">{book.rak || 'Umum'}</span></td></tr>
              </tbody>
            </table>

            <div className="mb-4">
              <h6 className="fw-bold mb-2">Sinopsis Buku:</h6>
              <p className="text-muted text-sm leading-relaxed">{book.deskripsi || 'Tidak ada deskripsi singkat untuk buku ini. Silakan hubungi pustakawan perpustakaan Lexora untuk detail lebih lanjut.'}</p>
            </div>

            <div className="d-flex gap-2">
              {book.stok > 0 ? (
                <button className="btn btn-lexora px-5 rounded-3 py-2" onClick={handlePesan}>
                  <i className="bi bi-calendar-check me-2"></i> Ajukan Peminjaman Buku
                </button>
              ) : (
                <button className="btn px-5 rounded-3 py-2 fw-semibold text-dark border-0" onClick={handlePesan} style={{ background: '#f59e0b', transition: 'background .15s' }}>
                  <i className="bi bi-calendar-plus me-2"></i> Gabung Antrean Reservasi
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
