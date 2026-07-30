import React from 'react';
import { db } from '../../data/mockData';

export default function KoleksiKategoriPage({ setPage, setSelectedBook, setSelectedCategory }) {
  const books = db.getBooks();
  const categories = db.getCategories();

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-3">Koleksi Per Kategori</div>
      <p className="text-muted text-sm mb-4">Jelajahi buku berdasarkan rak & genre yang tertata rapi di Perpustakaan Lexora.</p>
      
      <div className="row g-4">
        {categories.map(c => {
          const catBooks = books.filter(b => b.kategori === c);
          return (
            <div key={c} className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold text-primary mb-0">{c}</h5>
                  <span className="badge bg-primary-subtle text-primary rounded-pill">{catBooks.length} Buku</span>
                </div>
                <p className="text-muted text-xs mb-4">Koleksi buku-buku pilihan terbaik dalam kategori {c} untuk mendukung literasi Anda.</p>
                <div className="d-flex gap-2 overflow-x-auto pb-2 mb-3">
                  {catBooks.slice(0, 3).map(b => (
                    <div key={b.id} className="rounded bg-light p-2 text-center flex-shrink-0" style={{ width: '70px', height: '90px' }} title={b.judul}>
                      <i className={`bi ${b.icon} text-primary fs-3`}></i>
                      <div className="text-xxs text-truncate mt-1" style={{ fontSize: '10px' }}>{b.judul}</div>
                    </div>
                  ))}
                </div>
                <button className="btn btn-lexora w-100 rounded-3 mt-auto py-2 text-sm" onClick={() => {
                  setSelectedCategory(c);
                  setPage('filter-kategori');
                }}>
                  Buka Koleksi {c}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
