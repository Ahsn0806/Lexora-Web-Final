import React, { useState, useEffect } from 'react';

export default function FilterPenerbitPage({ setPage, setSelectedBook }) {
  const [books, setBooks] = useState([]);
  const [publishers, setPublishers] = useState([]);
  const [selectedPub, setSelectedPub] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const token = localStorage.getItem("token");
        
        // Fetch books
        const booksRes = await fetch("http://localhost:5000/api/books", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const booksData = await booksRes.json();
        if (!booksRes.ok) {
          throw new Error(booksData.message || "Gagal memuat data buku.");
        }
        const booksList = booksData.data || [];
        setBooks(booksList);

        // Fetch publishers
        const pubRes = await fetch("http://localhost:5000/api/publishers", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const pubData = await pubRes.json();
        if (!pubRes.ok) {
          throw new Error(pubData.message || "Gagal memuat penerbit.");
        }
        const pubList = pubData.data || [];

        // Build unique publisher list from books and publishers table
        const uniquePubNames = [...new Set(booksList.map(b => b.penerbit).filter(Boolean))];
        const combinedPublishers = uniquePubNames.map((name, idx) => {
          const matched = pubList.find(p => p.nama.toLowerCase() === name.toLowerCase());
          return matched || { id: idx + 1000, nama: name };
        });

        setPublishers(combinedPublishers);
        if (combinedPublishers.length > 0) {
          setSelectedPub(combinedPublishers[0].nama);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filtered = books.filter(b => b.penerbit && selectedPub && b.penerbit.toLowerCase().includes(selectedPub.toLowerCase()));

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
      <div className="page-label mb-3">Filter Berdasarkan Penerbit</div>
      
      <div className="chip-row mb-4">
        {publishers.map(p => (
          <button key={p.id} className={`chip ${selectedPub === p.nama ? 'active' : ''}`} onClick={() => setSelectedPub(p.nama)}>
            {p.nama}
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
                  Detail
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center text-muted py-5 w-100 bg-white rounded-4 shadow-sm border-0 mx-auto">
            <i className="bi bi-journal-x fs-1 d-block mb-2 text-secondary"></i>
            Belum ada koleksi buku dari penerbit ini.
          </div>
        )}
      </div>
    </main>
  );
}
