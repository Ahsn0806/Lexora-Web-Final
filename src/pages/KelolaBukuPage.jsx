import React, { useState, useEffect } from 'react';
import { db } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';

function KelolaBukuPage({ setPage, setSelectedBook }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/api/books");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Gagal mengambil data buku.");
      }
      setBooks(data.data || []);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
      // Fallback
      setBooks(db.getBooks());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAdd = () => {
    setPage('admin-tambah-buku');
  };

  const handleView = (id) => {
    setSelectedBook(id);
    setPage('admin-detail-buku');
  };

  const handleEdit = (id) => {
    setSelectedBook(id);
    setPage('admin-edit-buku');
  };

  const handleDelete = (id) => {
    setSelectedBook(id);
    setPage('admin-hapus-buku');
  };

  const filtered = books.filter(b =>
    b.judul.toLowerCase().includes(search.toLowerCase()) ||
    b.pengarang.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="text-center py-5">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-2 text-muted">Memuat data buku...</p>
    </div>
  );

  return (
    <main className="container-fluid py-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="page-label" style={{marginBottom:0}}>Kelola Buku</div>
        <button className="btn btn-lexora btn-lexora-sm rounded-3" onClick={handleAdd}>
          <i className="bi bi-plus-lg me-1" /> Tambah Buku
        </button>
      </div>

      {error && (
        <div className="alert alert-warning border-0 rounded-3 text-sm py-2 mb-3">
          <i className="bi bi-info-circle me-1" /> {error}
        </div>
      )}

      {/* Search */}
      <div className="mb-3">
        <input type="search" className="form-control rounded-3" placeholder="Cari buku..."
          value={search} onChange={e => setSearch(e.target.value)} style={{maxWidth:320}} />
      </div>

      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table lexora-table mb-0">
              <thead>
                <tr><th>NO</th><th>Judul</th><th>Pengarang</th><th>Kategori</th><th>Stok</th><th>Status</th><th>Aksi</th></tr>
              </thead>
              <tbody>
                {filtered.map((b,i) => (
                  <tr key={b.id}>
                    <td style={{color:"#aaa"}}>{i+1}</td>
                    <td style={{fontWeight:500}}>{b.judul}</td>
                    <td>{b.pengarang}</td>
                    <td><span className="badge" style={{background:"#edf0f7",color:"#3a4a7a",fontSize:10}}>{b.kategori}</span></td>
                    <td>{b.stok}</td>
                    <td><StatusBadge status={b.stok > 0 ? 'tersedia' : 'habis'} /></td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm p-0" style={{color:"#185FA5",background:"none",border:"none"}}
                          onClick={() => handleView(b.id)} title="Detail Spesifikasi">
                          <i className="bi bi-eye" style={{fontSize:15}} />
                        </button>
                        <button className="btn btn-sm p-0" style={{color:"#555",background:"none",border:"none"}}
                          onClick={() => handleEdit(b.id)} title="Edit Buku">
                          <i className="bi bi-pencil-square" style={{fontSize:15}} />
                        </button>
                        <button className="btn btn-sm p-0" style={{color:"#9b2626",background:"none",border:"none"}}
                          onClick={() => handleDelete(b.id)} title="Hapus Buku">
                          <i className="bi bi-trash" style={{fontSize:15}} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">Tidak ada buku ditemukan.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

export default KelolaBukuPage;
