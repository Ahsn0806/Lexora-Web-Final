import React, { useState, useEffect } from 'react';

export default function AdminKategoriBuku({ setPage }) {
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);
  const [newKategori, setNewKategori] = useState('');
  const [newRak, setNewRak] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);
  const [editName, setEditName] = useState('');
  const [editRak, setEditRak] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadData() {
    try {
      const token = localStorage.getItem("token");
      
      const catRes = await fetch("http://localhost:5000/api/categories", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const catData = await catRes.json();
      if (!catRes.ok) {
        throw new Error(catData.message || "Gagal memuat kategori.");
      }

      const booksRes = await fetch("http://localhost:5000/api/books", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const booksData = await booksRes.json();
      if (!booksRes.ok) {
        throw new Error(booksData.message || "Gagal memuat data buku.");
      }

      setCategories(catData.data || []);
      setBooks(booksData.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Helper to count books per category
  const getBookCount = (catName) => {
    return books.filter(b => b.kategori && b.kategori.toLowerCase() === catName.toLowerCase()).length;
  };

  // Quick add handler
  const handleQuickAdd = async (e) => {
    e.preventDefault();
    if (!newKategori.trim()) return;
    
    // Check if category already exists
    if (categories.some(c => c.nama.toLowerCase() === newKategori.trim().toLowerCase())) {
      alert("Kategori ini sudah ada!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ nama: newKategori.trim(), rak: newRak.trim() || 'Rak -' })
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal menambahkan kategori.");
      }
      setNewKategori('');
      setNewRak('');
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!editName.trim()) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/categories/${editingCategory.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ nama: editName.trim(), rak: editRak.trim() || 'Rak -' })
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal mengubah kategori.");
      }
      setEditingCategory(null);
      setEditName('');
      setEditRak('');
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  // Find most popular category based on book counts
  let popularCategory = "-";
  let maxBooks = 0;
  categories.forEach(c => {
    const count = getBookCount(c.nama);
    if (count > maxBooks) {
      maxBooks = count;
      popularCategory = c.nama;
    }
  });

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat kategori...</p>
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
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="page-label mb-0">Manajemen Kategori Buku</div>
      </div>

      <div className="row">
        {/* Left Column: List of Categories */}
        <div className="col-lg-7 mb-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h5 className="fw-bold mb-0 text-dark" style={{ fontSize: '16px' }}>Daftar Kategori</h5>
              <span className="badge rounded-pill fw-semibold" style={{ backgroundColor: '#f1f5f9', color: '#475569', fontSize: '11px', padding: '5px 12px' }}>
                {categories.length} Kategori
              </span>
            </div>
            
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr className="text-muted" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
                    <th scope="col" className="ps-0 border-0 pb-3">NAMA KATEGORI</th>
                    <th scope="col" className="border-0 pb-3">LOKASI RAK</th>
                    <th scope="col" className="text-end border-0 pb-3">JUMLAH BUKU</th>
                    <th scope="col" className="text-end pe-0 border-0 pb-3">AKSI</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((c) => {
                    const bookCount = getBookCount(c.nama);
                    return (
                       <tr key={c.id}>
                        <td className="ps-0 py-3 fw-semibold text-dark d-flex align-items-center gap-2" style={{ borderBottomColor: '#f1f5f9' }}>
                          <i className="bi bi-folder2-open text-warning fs-5"></i>
                          <span>{c.nama}</span>
                        </td>
                        <td style={{ borderBottomColor: '#f1f5f9' }}>
                          <span className="badge rounded-pill fw-medium" style={{ backgroundColor: '#e0f2fe', color: '#0369a1', fontSize: '11px', padding: '4px 10px' }}>
                            {c.rak || 'Rak -'}
                          </span>
                        </td>
                        <td className="text-end fw-bold text-secondary style-book-count" style={{ fontSize: '13.5px', borderBottomColor: '#f1f5f9' }}>
                          {bookCount} Buku
                        </td>
                        <td className="text-end pe-0" style={{ borderBottomColor: '#f1f5f9' }}>
                          <button 
                            className="btn btn-sm btn-outline-warning rounded-3 border-0 py-1"
                            onClick={() => {
                              setEditingCategory(c);
                              setEditName(c.nama);
                              setEditRak(c.rak || '');
                            }}
                          >
                            <i className="bi bi-pencil-square"></i> Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Statistics & Quick Add */}
        <div className="col-lg-5 mb-4">
          {/* Summary Dashboard Box */}
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
            <h5 className="fw-bold mb-3 text-dark" style={{ fontSize: '16px' }}>Ringkasan Statistik</h5>
            
            <div className="row g-3">
              <div className="col-6">
                <div className="p-3 rounded-4" style={{ backgroundColor: '#f0fdf4', border: '1px solid #dcfce7' }}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-grid-fill text-success fs-5"></i>
                    <span className="text-muted fw-semibold" style={{ fontSize: '10px', letterSpacing: '0.3px' }}>TOTAL KATEGORI</span>
                  </div>
                  <h3 className="fw-extrabold mb-0 text-success" style={{ fontWeight: 800 }}>{categories.length}</h3>
                </div>
              </div>
              <div className="col-6">
                <div className="p-3 rounded-4" style={{ backgroundColor: '#fef3c7', border: '1px solid #fde68a' }}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <i className="bi bi-award-fill text-warning fs-5"></i>
                    <span className="text-muted fw-semibold" style={{ fontSize: '10px', letterSpacing: '0.3px' }}>TERPOPULER</span>
                  </div>
                  <h6 className="fw-bold mb-0 text-warning text-truncate" title={popularCategory} style={{ fontSize: '14px', paddingTop: '4px' }}>
                    {popularCategory}
                  </h6>
                  <small className="text-muted" style={{ fontSize: '10px' }}>{maxBooks} Buku</small>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Add Card */}
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold mb-2 text-dark" style={{ fontSize: '16px' }}>Tambah Kategori Cepat</h5>
            <p className="text-muted mb-4" style={{ fontSize: '12px', lineHeight: 1.5 }}>
              Tulis nama kategori baru di bawah untuk menambahkannya langsung ke sistem tanpa berpindah halaman.
            </p>
            
            <form onSubmit={handleQuickAdd}>
              <div className="mb-3">
                <label className="form-label text-muted fw-semibold" style={{ fontSize: '12px' }}>Nama Kategori / Genre</label>
                <input 
                  type="text" 
                  className="form-control rounded-3 py-2 mb-2" 
                  placeholder="Contoh: Novel, Biografi"
                  value={newKategori} 
                  onChange={(e) => setNewKategori(e.target.value)} 
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-muted fw-semibold" style={{ fontSize: '12px' }}>Lokasi Rak</label>
                <input 
                  type="text" 
                  className="form-control rounded-3 py-2 mb-3" 
                  placeholder="Contoh: Rak A, Rak B-01"
                  value={newRak} 
                  onChange={(e) => setNewRak(e.target.value)} 
                  required 
                />
                <button type="submit" className="btn btn-lexora w-100 rounded-3 py-2 d-flex align-items-center justify-content-center gap-1">
                  <i className="bi bi-plus-lg"></i> Tambah Kategori
                </button>
              </div>
            </form>
          </div>

          {/* Edit Category Card (Conditionally Rendered) */}
          {editingCategory && (
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mt-4">
              <h5 className="fw-bold mb-2 text-dark" style={{ fontSize: '16px' }}>Edit Kategori</h5>
              <p className="text-muted mb-4" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                Ubah nama kategori di bawah ini lalu klik Simpan.
              </p>
              
              <form onSubmit={handleEditSubmit}>
                <div className="mb-3">
                  <label className="form-label text-muted fw-semibold" style={{ fontSize: '12px' }}>Nama Kategori Baru</label>
                  <input 
                    type="text" 
                    className="form-control rounded-3 py-2 mb-2" 
                    value={editName} 
                    onChange={(e) => setEditName(e.target.value)} 
                    required 
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-muted fw-semibold" style={{ fontSize: '12px' }}>Lokasi Rak Baru</label>
                  <input 
                    type="text" 
                    className="form-control rounded-3 py-2 mb-3" 
                    value={editRak} 
                    onChange={(e) => setEditRak(e.target.value)} 
                    required 
                  />
                  <div className="d-flex gap-2 justify-content-end">
                    <button type="button" className="btn btn-light rounded-3 px-3 border" onClick={() => setEditingCategory(null)}>
                      Batal
                    </button>
                    <button type="submit" className="btn btn-lexora rounded-3 px-3 d-flex align-items-center gap-1 text-white">
                      <i className="bi bi-check-lg"></i> Simpan
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
