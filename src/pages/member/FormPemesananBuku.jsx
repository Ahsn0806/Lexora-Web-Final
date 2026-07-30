import React, { useState, useEffect } from 'react';

const getActiveUser = () => {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    try {
      return JSON.parse(storedUser);
    } catch (e) {
      // fallback
    }
  }
  return { nama: "Anggota", nim: "" };
};

export default function FormPemesananBuku({ setPage, selectedBookId, setLastReceipt }) {
  const user = getActiveUser();
  const [book, setBook] = useState(null);
  const [duration, setDuration] = useState(7);
  const [queueCount, setQueueCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const token = localStorage.getItem("token");
        
        // 1. Fetch book details
        const bookRes = await fetch(`http://localhost:5000/api/books/${selectedBookId}`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const bookData = await bookRes.json();
        if (!bookRes.ok) {
          throw new Error(bookData.message || "Gagal memuat detail buku.");
        }
        setBook(bookData.data);

        // 2. Fetch reservations queue count
        const resRes = await fetch(`http://localhost:5000/api/reservations`, {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (resRes.ok) {
          const resData = await resRes.json();
          const filtered = (resData.data || []).filter(r => r.book_id === Number(selectedBookId) && r.status === 'menunggu');
          setQueueCount(filtered.length);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (selectedBookId) {
      loadData();
    } else {
      setError("ID Buku tidak ditemukan.");
      setLoading(false);
    }
  }, [selectedBookId]);

  const handlePesanSubmit = async (e) => {
    e.preventDefault();
    if (!book) return;
    setError('');
    setSubmitting(true);

    try {
      const token = localStorage.getItem("token");

      if (book.stok > 0) {
        // Direct Loan Flow
        const response = await fetch("http://localhost:5000/api/loans", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            nim: user.nim,
            book_id: book.id
          })
        });

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memproses peminjaman.");
        }

        const newLoan = {
          id: result.data.loan_id,
          judulBuku: result.data.judul_buku,
          tglPinjam: result.data.tgl_pinjam,
          tglTenggat: result.data.tgl_tenggat
        };

        setLastReceipt(newLoan);
        setPage('konfirmasi-pemesanan');
      } else {
        // Reservation Flow (Stok Kosong)
        const response = await fetch("http://localhost:5000/api/reservations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({
            book_id: book.id
          })
        });

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal mengajukan reservasi.");
        }

        alert(`Sukses mengajukan reservasi! Anda masuk ke Antrean #${result.data.antrean}. Silakan pantau status antrean Anda di sini.`);
        setPage('riwayat-pemesanan');
      }
    } catch (err) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat form pemesanan...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid py-4">
        <div className="alert alert-danger border-0 rounded-3 text-center">
          <i className="bi bi-exclamation-circle me-2"></i> {error}
        </div>
        <button className="btn btn-lexora mx-auto d-block" onClick={() => setPage('katalog')}>Kembali ke Katalog</button>
      </div>
    );
  }

  const currentQueueNum = queueCount + 1;

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">{book.stok > 0 ? 'Form Pemesanan / Peminjaman' : 'Form Antrean Reservasi Buku'}</div>
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: '600px' }}>
        <div className="d-flex gap-3 align-items-center mb-4 bg-light p-3 rounded-3">
          <div className="rounded bg-white p-3 shadow-sm d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
            <i className="bi bi-book text-primary fs-3"></i>
          </div>
          <div>
            <h6 className="fw-bold mb-1">{book.judul}</h6>
            <small className="text-muted">{book.pengarang} | Rak: {book.rak}</small>
          </div>
        </div>
        
        <form onSubmit={handlePesanSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">Nama Peminjam</label>
            <input type="text" className="form-control rounded-3 bg-light" value={user.nama} disabled />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">NIM Anggota</label>
            <input type="text" className="form-control rounded-3 bg-light" value={user.nim} disabled />
          </div>
          
          {book.stok > 0 ? (
            <div className="mb-4">
              <label className="form-label fw-semibold text-muted">Durasi Peminjaman (Hari)</label>
              <select className="form-select rounded-3" value={duration} onChange={(e) => setDuration(e.target.value)}>
                <option value={7}>7 Hari (Standar)</option>
                <option value={14}>14 Hari (Maksimal)</option>
              </select>
            </div>
          ) : (
            <div className="mb-4">
              <label className="form-label fw-semibold text-muted">Posisi Antrean Anda</label>
              <input type="text" className="form-control rounded-3 bg-warning-subtle text-warning-emphasis fw-bold" value={`Antrean #${currentQueueNum}`} disabled />
            </div>
          )}
          
          {book.stok > 0 ? (
            <div className="alert alert-warning border-0 text-sm mb-4">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              Harap kembalikan buku tepat waktu. Keterlambatan akan dikenakan denda Rp 1.000 / hari.
            </div>
          ) : (
            <div className="alert alert-info border-0 text-sm mb-4" style={{ backgroundColor: '#e0f2fe', color: '#0369a1' }}>
              <i className="bi bi-info-circle-fill me-2"></i>
              Buku ini sedang kosong. Anda akan masuk dalam antrean reservasi. Ketika stok tersedia dan dikonfirmasi pustakawan, status akan menjadi "Siap Diambil".
            </div>
          )}
          
          <div className="d-flex gap-2 justify-content-end">
            <button type="button" className="btn btn-light rounded-3 px-4 border" onClick={() => setPage('katalog')} disabled={submitting}>Batal</button>
            <button type="submit" className="btn btn-lexora rounded-3 px-4" disabled={submitting}>
              {submitting ? "Memproses..." : (book.stok > 0 ? 'Pinjam Sekarang' : 'Gabung Antrean Reservasi')}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
