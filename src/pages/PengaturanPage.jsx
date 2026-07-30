import React, { useState, useEffect } from 'react';

function PengaturanPage() {
  const [settings, setSettings] = useState({
    nama: "",
    denda: 1000,
    maks: 5,
    durasi: 14,
    jam_buka: "08:00 - 17:00",
    alamat: "",
    kontak: ""
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  function setS(k, v) { 
    setSettings(p => ({ ...p, [k]: v })); 
  }

  useEffect(() => {
    async function loadSettings() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/settings", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat pengaturan.");
        }
        if (result.data) {
          setSettings({
            nama: result.data.nama_perpustakaan || "",
            denda: result.data.denda_per_hari || 1000,
            maks: result.data.limit_pinjam_buku || 5,
            durasi: result.data.max_hari_pinjam || 14,
            jam_buka: result.data.jam_buka || "08:00 - 17:00",
            alamat: result.data.alamat || "",
            kontak: result.data.kontak || ""
          });
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setError('');
    setSaved(false);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          nama_perpustakaan: settings.nama,
          denda_per_hari: settings.denda,
          limit_pinjam_buku: settings.maks,
          max_hari_pinjam: settings.durasi,
          jam_buka: settings.jam_buka,
          alamat: settings.alamat,
          kontak: settings.kontak
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal menyimpan pengaturan.");
      }

      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan.");
    }
  }

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat pengaturan...</p>
      </div>
    );
  }

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Pengaturan Sistem</div>
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: '600px' }}>
        <div className="card-body p-0">
          {saved && (
            <div className="alert alert-success d-flex align-items-center gap-2 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-check-circle-fill" /> Pengaturan berhasil disimpan!
            </div>
          )}
          {error && (
            <div className="alert alert-danger d-flex align-items-center gap-2 mb-3" style={{ fontSize: 13 }}>
              <i className="bi bi-exclamation-circle-fill" /> {error}
            </div>
          )}
          <form onSubmit={handleSave}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-muted" style={{ fontSize: 12 }}>Nama Perpustakaan</label>
              <input type="text" className="form-control rounded-3" value={settings.nama} onChange={e => setS("nama", e.target.value)} required />
              <small className="text-muted" style={{ fontSize: 11 }}>Tampil di halaman utama</small>
            </div>
            <div className="row mb-3">
              <div className="col-md-6 mb-3 mb-md-0">
                <label className="form-label fw-semibold text-muted" style={{ fontSize: 12 }}>Denda per Hari (Rupiah)</label>
                <input type="number" className="form-control rounded-3" value={settings.denda} onChange={e => setS("denda", Number(e.target.value))} required />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold text-muted" style={{ fontSize: 12 }}>Maks. Buku Dipinjam</label>
                <input type="number" className="form-control rounded-3" value={settings.maks} onChange={e => setS("maks", Number(e.target.value))} required />
              </div>
            </div>
            <div className="row mb-4">
              <div className="col-md-6 mb-3 mb-md-0">
                <label className="form-label fw-semibold text-muted" style={{ fontSize: 12 }}>Durasi Pinjam (Hari)</label>
                <input type="number" className="form-control rounded-3" value={settings.durasi} onChange={e => setS("durasi", Number(e.target.value))} required />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold text-muted" style={{ fontSize: 12 }}>Jam Buka Operasional</label>
                <input type="text" className="form-control rounded-3" value={settings.jam_buka} onChange={e => setS("jam_buka", e.target.value)} required />
              </div>
            </div>
            <button type="submit" className="btn btn-lexora rounded-3 px-4">
              <i className="bi bi-floppy me-1" /> Simpan Pengaturan
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default PengaturanPage;
