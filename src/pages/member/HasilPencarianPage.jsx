import React from 'react';
import { db } from '../../data/mockData';

export default function HasilPencarianPage({ setPage, search, setSelectedBook }) {
  const books = db.getBooks();
  const query = search ? search.toLowerCase().trim() : '';
  
  const results = books.filter(b => 
    b.judul.toLowerCase().includes(query) || 
    b.pengarang.toLowerCase().includes(query) || 
    b.kategori.toLowerCase().includes(query)
  );

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-2">Hasil Pencarian</div>
      <p className="text-muted text-sm mb-4">Ditemukan <strong>{results.length}</strong> buku untuk kata kunci: <strong className="text-primary">"{search}"</strong></p>
      
      <div className="row g-3">
        {results.map(b => (
          <div key={b.id} className="col-md-6 col-lg-4 col-xl-3">
            <div className="card border-0 shadow-sm rounded-4 h-100 book-card p-3">
              <div className="rounded-3 p-4 d-flex align-items-center justify-content-center mb-3" style={{ backgroundColor: b.cover, height: '160px' }}>
                <i className={`bi ${b.icon} text-primary fs-1`}></i>
              </div>
              <h6 className="fw-bold text-dark mb-1 text-truncate">{b.judul}</h6>
              <small className="text-muted d-block mb-3 text-truncate">{b.pengarang}</small>
              <div className="d-flex justify-content-between align-items-center mt-auto">
                <span className={`badge bg-secondary-subtle text-secondary rounded-pill`}>{b.kategori}</span>
                <button className="btn btn-lexora btn-lexora-sm rounded-2 py-1 px-2" onClick={() => { setSelectedBook(b.id); setPage('detail-buku-member'); }}>
                  Detail
                </button>
              </div>
            </div>
          </div>
        ))}
        {results.length === 0 && (
          <div className="text-center text-muted py-5">
            <i className="bi bi-search fs-1 mb-3 d-block text-secondary"></i>
            Tidak ada buku yang sesuai dengan pencarian Anda. Silakan cari dengan judul, pengarang atau kategori lain.
          </div>
        )}
      </div>
    </main>
  );
}
