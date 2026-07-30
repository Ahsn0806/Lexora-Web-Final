import React, { useState, useEffect } from 'react';

export default function FilterKategoriPage({ setPage, setSelectedBook, selectedCategory, setSelectedCategory }) {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    return () => {
      if (setSelectedCategory) {
        setSelectedCategory(null);
      }
    };
  }, [setSelectedCategory]);

  useEffect(() => {
    async function loadData() {
      try {
        const token = localStorage.getItem("token");
        
        // 1. Fetch categories
        const catRes = await fetch("http://localhost:5000/api/categories", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const catData = await catRes.json();
        if (!catRes.ok) {
          throw new Error(catData.message || "Gagal memuat kategori.");
        }
        
        const list = catData.data || [];
        setCategories(list);
        if (selectedCategory) {
          setSelectedCat(selectedCategory);
        } else if (list.length > 0) {
          setSelectedCat(list[0].nama);
        }

        // 2. Fetch books
        const booksRes = await fetch("http://localhost:5000/api/books", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const booksData = await booksRes.json();
        if (!booksRes.ok) {
          throw new Error(booksData.message || "Gagal memuat data buku.");
        }
        setBooks(booksData.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filtered = books.filter(b => b.kategori && selectedCat && b.kategori.toLowerCase() === selectedCat.toLowerCase());

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data...</p>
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
      <div className="page-label mb-3">Filter Berdasarkan Kategori</div>
      
      <div className="chip-row mb-4">
        {categories.map(c => (
          <button key={c.id} className={`chip ${selectedCat === c.nama ? 'active' : ''}`} onClick={() => setSelectedCat(c.nama)}>
            {c.nama}
          </button>
        ))}
      </div>

      <div className="row g-3">
        {filtered.map(b => (
          <div key={b.id} className="col-md-6 col-lg-4 col-xl-3">
            <div className="card border-0 shadow-sm rounded-4 h-100 book-card p-3">
              <div className="book-cover rounded-3 mb-3 d-flex align-items-center justify-content-center overflow-hidden bg-light" style={{ height: '160px', position: 'relative' }}>
                {b.cover && b.cover.startsWith('#') ? (
                  <div className="w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: b.cover }}>
                    <i className={`bi ${b.icon || 'bi-book'} text-primary`} style={{ fontSize: '3rem' }}></i>
                  </div>
                ) : (
                  <img 
                    src={`http://localhost:5000/uploads/${b.cover}`} 
                    alt={b.judul} 
                    className="w-100 h-100" 
                    style={{ objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.parentNode.innerHTML = `<div class="w-100 h-100 d-flex align-items-center justify-content-center" style="background:#e8edf5"><i class="bi bi-book text-primary" style="font-size:2.5rem"></i></div>`;
                    }}
                  />
                )}
              </div>
              <h6 className="fw-bold text-dark mb-1 text-truncate">{b.judul}</h6>
              <small className="text-muted d-block mb-3 text-truncate">{b.pengarang}</small>
              <div className="d-flex justify-content-between align-items-center mt-auto">
                <span className={`badge ${b.stok > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                  {b.stok > 0 ? 'Tersedia' : 'Kosong'}
                </span>
                <button className="btn btn-lexora btn-lexora-sm rounded-2 py-1 px-2" onClick={() => { setSelectedBook(b.id); setPage('detail-buku-member'); }}>
                  Lihat Detail
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div className="text-center text-muted py-5 mx-auto">Tidak ada buku dalam kategori ini.</div>}
      </div>
    </main>
  );
}
