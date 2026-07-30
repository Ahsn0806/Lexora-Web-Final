import React, { useState, useEffect } from 'react';
import { formatDate } from '../../utils/format';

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

export default function TagihanSayaPage() {
  const user = getActiveUser();
  const [fines, setFines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchFines() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/fines/my", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat tagihan denda.");
        }
        setFines(result.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (user.nim) {
      fetchFines();
    } else {
      setLoading(false);
    }
  }, [user.nim]);

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data tagihan...</p>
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

  const unpaidFines = fines.filter(f => f.status === 'belum-bayar');
  const totalUnpaid = unpaidFines.reduce((acc, curr) => acc + curr.jumlah, 0);

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Tagihan Denda Saya</div>
      
      <div className="row g-4">
        {/* Total Fine Card */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4" style={{ background: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)', color: '#fff' }}>
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2" style={{ opacity: 0.9 }}>
              <i className="bi bi-wallet2"></i> Total Denda Belum Bayar
            </h5>
            <h2 className="fw-extrabold mb-1" style={{ fontWeight: 800 }}>Rp {totalUnpaid.toLocaleString('id-ID')}</h2>
            <small style={{ opacity: 0.8 }}>Harap segera lakukan pelunasan di meja administrasi perpustakaan.</small>
          </div>
        </div>

        {/* Fines History Table */}
        <div className="col-md-8">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold text-dark mb-4">Rincian Riwayat & Tagihan Denda</h5>
            
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr className="text-muted" style={{ fontSize: '11px', letterSpacing: '0.5px' }}>
                    <th scope="col" className="ps-0 border-0 pb-3">BUKU</th>
                    <th scope="col" className="border-0 pb-3">TANGGAL DENDA</th>
                    <th scope="col" className="border-0 pb-3">NOMINAL</th>
                    <th scope="col" className="text-end pe-0 border-0 pb-3">STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {fines.map((f) => (
                    <tr key={f.id}>
                      <td className="ps-0 py-3 fw-semibold text-dark border-bottom border-light">
                        <div className="text-truncate" style={{ maxWidth: '240px' }} title={f.judul_buku}>
                          {f.judul_buku}
                        </div>
                      </td>
                      <td className="text-muted border-bottom border-light" style={{ fontSize: '13px' }}>
                        {formatDate(f.tgl_denda)}
                      </td>
                      <td className="fw-bold text-dark border-bottom border-light" style={{ fontSize: '13.5px' }}>
                        Rp {f.jumlah.toLocaleString('id-ID')}
                      </td>
                      <td className="text-end pe-0 border-bottom border-light">
                        {f.status === 'lunas' ? (
                          <span className="badge rounded-pill fw-bold" style={{ backgroundColor: '#dcfce7', color: '#16a34a', fontSize: '10.5px', padding: '4px 12px' }}>
                            Lunas
                          </span>
                        ) : (
                          <span className="badge rounded-pill fw-bold" style={{ backgroundColor: '#fee2e2', color: '#dc2626', fontSize: '10.5px', padding: '4px 12px' }}>
                            Belum Bayar
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                  
                  {fines.length === 0 && (
                    <tr>
                      <td colSpan="4" className="text-center text-muted py-5 border-0">
                        <i className="bi bi-emoji-smile fs-2 d-block mb-2 text-success"></i>
                        Selamat! Anda bebas dari tagihan denda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
