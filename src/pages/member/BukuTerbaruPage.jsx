import React, { useState, useEffect } from 'react';
import { db } from '../../data/mockData';

export default function BukuTerbaruPage({ setPage, setSelectedBook }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/api/books");
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.message || "Gagal mengambil data buku terbaru.");
        }
        setBooks(data.data || []);
      } catch (err) {
        setError(err.message || "Terjadi kesalahan koneksi server.");
        setBooks(db.getBooks());
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  // Show last 4 books by sorting highest ID first
  const latestBooks = [...books].sort((a, b) => b.id - a.id).slice(0, 4);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat buku terbaru...</p>
      </div>
    );
  }

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-3">Halaman Buku Terbaru</div>
      <p className="text-muted text-sm mb-4">Showcase koleksi buku-buku teranyar yang baru saja diakuisisi oleh pustakawan Lexora bulan ini!</p>
      
      <div className="row g-4">
        {latestBooks.map(b => (
          <div key={b.id} className="col-md-6 col-lg-3">
            <div className="card border-0 shadow-sm rounded-4 h-100 p-3 bg-white text-center position-relative overflow-hidden">
              <span className="position-absolute top-0 start-0 bg-warning text-white py-1 px-3 text-xs fw-bold rounded-bottom-end" style={{ transform: 'rotate(-5deg)', marginTop: '5px', zIndex: 10 }}>BARU!</span>
              <div className="book-cover rounded-3 mb-3 mt-2 d-flex align-items-center justify-content-center overflow-hidden bg-light" style={{ height: '180px', position: 'relative', width: '100%' }}>
                {b.cover && b.cover.startsWith('#') ? (
                  <div className="w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: b.cover }}>
                    <i className={`bi ${b.icon || 'bi-book'} text-primary`} style={{ fontSize: '4rem' }}></i>
                  </div>
                ) : (
                  <img 
                    src={`http://localhost:5000/uploads/${b.cover}`} 
                    alt={b.judul} 
                    className="w-100 h-100" 
                    style={{ objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.parentNode.innerHTML = `<div class="w-100 h-100 d-flex align-items-center justify-content-center" style="background:#e8edf5"><i class="bi bi-book text-primary" style="font-size:3rem"></i></div>`;
                    }}
                  />
                )}
              </div>
              <h5 className="fw-bold text-dark mb-1 text-truncate">{b.judul}</h5>
              <small className="text-muted d-block mb-3">{b.pengarang}</small>
              <div className="text-xs text-muted mb-3 bg-light p-2 rounded">{b.penerbit} ({b.tahun})</div>
              
              <button className="btn btn-lexora w-100 rounded-3 py-2 text-sm mt-auto" onClick={() => { setSelectedBook(b.id); setPage('detail-buku-member'); }}>
                Lihat Selengkapnya
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
