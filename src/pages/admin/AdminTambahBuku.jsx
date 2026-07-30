import React, { useState, useEffect } from 'react';

export default function AdminTambahBuku({ setPage }) {
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [publishers, setPublishers] = useState([]);

  const [judul, setJudul] = useState('');
  const [pengarang, setPengarang] = useState('');
  const [penerbit, setPenerbit] = useState('');
  const [kategori, setKategori] = useState('');
  const [stok, setStok] = useState(1);
  const [rak, setRak] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadFormData() {
      try {
        const token = localStorage.getItem("token");
        
        // 1. Fetch categories
        const catRes = await fetch("http://localhost:5000/api/categories", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const catData = await catRes.json();
        
        // 2. Fetch authors
        const authRes = await fetch("http://localhost:5000/api/authors", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const authData = await authRes.json();
        
        // 3. Fetch publishers
        const pubRes = await fetch("http://localhost:5000/api/publishers", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const pubData = await pubRes.json();

        const loadedCats = catData.data || [];
        const loadedAuths = authData.data || [];
        const loadedPubs = pubData.data || [];

        setCategories(loadedCats);
        setAuthors(loadedAuths);
        setPublishers(loadedPubs);

        // Set default selected values based on loaded data
        if (loadedAuths.length > 0) setPengarang(loadedAuths[0].nama);
        if (loadedPubs.length > 0) setPenerbit(loadedPubs[0].nama);
        if (loadedCats.length > 0) setKategori(loadedCats[0].nama);
      } catch (err) {
        console.error("Gagal memuat form data:", err.message);
      }
    }
    loadFormData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let coverFilename = '#e8edf5'; // Default placeholder

      // 1. Upload image if selected
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);

        const token = localStorage.getItem("token");
        const uploadRes = await fetch("http://localhost:5000/api/upload", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`
          },
          body: formData
        });

        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) {
          throw new Error(uploadData.message || "Gagal mengunggah cover buku.");
        }
        coverFilename = uploadData.filename;
      }

      // 2. Save book to MySQL
      const token = localStorage.getItem("token");
      const bookRes = await fetch("http://localhost:5000/api/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          judul,
          pengarang,
          penerbit,
          kategori,
          stok: Number(stok),
          rak,
          deskripsi,
          cover: coverFilename,
          icon: 'bi-book',
          isbn: '978-' + Math.floor(Math.random() * 1e9),
          tahun: new Date().getFullYear(),
          halaman: 240
        })
      });

      const bookData = await bookRes.json();
      if (!bookRes.ok) {
        throw new Error(bookData.message || "Gagal menyimpan data buku.");
      }

      setPage('kelola-buku');
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Tambah Buku Baru</div>
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: '600px' }}>
        {error && (
          <div className="alert alert-danger border-0 rounded-3 text-center mb-3">
            <i className="bi bi-exclamation-circle me-2"></i> {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Judul Buku</label>
            <input type="text" className="form-control rounded-3" value={judul} onChange={(e) => setJudul(e.target.value)} required />
          </div>
          
          <div className="row mb-3">
            <div className="col-md-6 mb-3 mb-md-0">
              <label className="form-label text-muted fw-semibold">Pengarang</label>
              <select className="form-select rounded-3" value={pengarang} onChange={(e) => setPengarang(e.target.value)} required>
                {authors.map((a) => (
                  <option key={a.id} value={a.nama}>{a.nama}</option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label text-muted fw-semibold">Penerbit</label>
              <select className="form-select rounded-3" value={penerbit} onChange={(e) => setPenerbit(e.target.value)} required>
                {publishers.map((p) => (
                  <option key={p.id} value={p.nama}>{p.nama}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="row mb-3">
            <div className="col-md-6 mb-3 mb-md-0">
              <label className="form-label text-muted fw-semibold">Kategori</label>
              <select className="form-select rounded-3" value={kategori} onChange={(e) => setKategori(e.target.value)} required>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.nama}>{cat.nama}</option>
                ))}
              </select>
            </div>
            <div className="col-md-3 mb-3 mb-md-0">
              <label className="form-label text-muted fw-semibold">Jumlah Stok</label>
              <input type="number" className="form-control rounded-3" value={stok} onChange={(e) => setStok(e.target.value)} required />
            </div>
            <div className="col-md-3">
              <label className="form-label text-muted fw-semibold">Lokasi Rak</label>
              <input type="text" className="form-control rounded-3" value={rak} onChange={(e) => setRak(e.target.value)} required />
            </div>
          </div>
          
          <div className="mb-3">
            <label className="form-label text-muted fw-semibold">Cover Buku (Gambar)</label>
            <input 
              type="file" 
              className="form-control rounded-3" 
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])} 
            />
            <small className="text-muted" style={{ fontSize: '11px' }}>Maksimal 2MB. Format: JPG, JPEG, PNG, WEBP.</small>
          </div>

          <div className="mb-4">
            <label className="form-label text-muted fw-semibold">Sinopsis / Deskripsi Buku</label>
            <textarea className="form-control rounded-3" rows="3" value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} required></textarea>
          </div>
          
          <div className="d-flex gap-2 justify-content-end">
            <button type="button" className="btn btn-light rounded-3 px-4 border" onClick={() => setPage('kelola-buku')} disabled={loading}>Batal</button>
            <button type="submit" className="btn btn-lexora rounded-3 px-4" disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan Buku"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
