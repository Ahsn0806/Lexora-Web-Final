import React, { useState, useEffect } from 'react';
import { formatDate } from '../../utils/format';

export default function AdminPengembalian({ setPage, setSelectedReceipt }) {
  const [loans, setLoans] = useState([]);
  const [loanId, setLoanId] = useState('');
  const [alert, setAlert] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchActiveLoans() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/loans", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat sirkulasi aktif.");
        }
        const active = (result.data || []).filter(l => l.status !== 'kembali');
        setLoans(active);
      } catch (err) {
        setAlert(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchActiveLoans();
  }, []);

  // Find detailed preview information for selected loan
  const selectedLoan = loans.find(x => x.id === Number(loanId));

  const handleReturn = async (e) => {
    e.preventDefault();
    const l = loans.find(x => x.id === Number(loanId));
    if (!l) {
      setAlert('ID Peminjaman tidak valid atau sudah dikembalikan!');
      return;
    }
    
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/loans/${loanId}/return`, {
        method: "PATCH",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal memproses pengembalian.");
      }
      
      const receipt = {
        id: l.id,
        namaAnggota: l.nama_anggota,
        judulBuku: l.judul_buku,
        tglPinjam: l.tgl_pinjam,
        denda: result.data.denda
      };

      setSelectedReceipt(receipt);
      setPage('konfirmasi-pengembalian');
    } catch (err) {
      setAlert(err.message || "Terjadi kesalahan.");
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data sirkulasi...</p>
      </div>
    );
  }

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Form Pengembalian Buku (Admin)</div>

      <div className="row">
        {/* Left Column: Form & Selected Transaction Details */}
        <div className="col-lg-6 mb-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white mb-4">
            <h5 className="fw-bold mb-3 text-dark" style={{ fontSize: '16px' }}>Proses Pengembalian</h5>
            {alert && <div className="alert alert-danger border-0 mb-3 text-center rounded-3">{alert}</div>}
            
            <form onSubmit={handleReturn}>
              <div className="mb-4">
                <label className="form-label text-muted fw-semibold" style={{ fontSize: '12px' }}>Pilih Sirkulasi Buku Aktif</label>
                <select className="form-select rounded-3 py-2" value={loanId} onChange={(e) => setLoanId(e.target.value)} required>
                  <option value="">-- Pilih Transaksi --</option>
                  {loans.map(l => (
                    <option key={l.id} value={l.id}>{l.nama_anggota} | {l.judul_buku} (ID: {l.id})</option>
                  ))}
                </select>
              </div>
              
              <button type="submit" className="btn btn-lexora w-100 py-2.5 rounded-3 fw-bold" style={{ letterSpacing: '0.3px' }}>
                Proses Pengembalian
              </button>
            </form>
          </div>

          {/* Dynamic Preview Card */}
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            {selectedLoan ? (
              <div>
                <h6 className="fw-bold mb-3 text-dark d-flex align-items-center gap-2" style={{ fontSize: '14px' }}>
                  <i className="bi bi-info-circle-fill text-primary"></i> Detail Transaksi Terpilih
                </h6>
                <div className="d-flex flex-column gap-2.5" style={{ fontSize: '13px' }}>
                  <div className="d-flex justify-content-between py-1.5 border-bottom border-light">
                    <span className="text-muted">Nama Anggota</span>
                    <span className="fw-semibold text-dark">{selectedLoan.nama_anggota} (NIM: {selectedLoan.nim})</span>
                  </div>
                  <div className="d-flex justify-content-between py-1.5 border-bottom border-light">
                    <span className="text-muted">Judul Buku</span>
                    <span className="fw-semibold text-dark text-truncate text-end" style={{ maxWidth: '220px' }} title={selectedLoan.judul_buku}>
                      {selectedLoan.judul_buku}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between py-1.5 border-bottom border-light">
                    <span className="text-muted">Tanggal Pinjam</span>
                    <span className="fw-semibold text-dark">{formatDate(selectedLoan.tgl_pinjam)}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1.5 border-bottom border-light">
                    <span className="text-muted">Tenggat Pengembalian</span>
                    <span className="fw-semibold text-dark">{formatDate(selectedLoan.tgl_tenggat)}</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center pt-2">
                    <span className="text-muted">Denda Terakumulasi</span>
                    {selectedLoan.denda > 0 ? (
                      <span className="badge rounded-pill fw-bold" style={{ backgroundColor: '#fee2e2', color: '#dc2626', fontSize: '11px', padding: '5px 12px' }}>
                        Rp {selectedLoan.denda.toLocaleString('id-ID')}
                      </span>
                    ) : (
                      <span className="badge rounded-pill fw-bold" style={{ backgroundColor: '#dcfce7', color: '#16a34a', fontSize: '11px', padding: '5px 12px' }}>
                        Tidak Ada Denda
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-4 text-center text-muted" style={{ fontSize: '13px' }}>
                <i className="bi bi-journal-check fs-2 d-block mb-2 text-secondary"></i>
                Silakan pilih salah satu transaksi sirkulasi aktif di atas atau dari daftar kanan untuk memuat pratinjau detail pengembalian.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Sirkulasi Memerlukan Tindakan */}
        <div className="col-lg-6 mb-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white h-100" style={{ minHeight: '430px' }}>
            <h5 className="fw-bold mb-3 text-dark d-flex align-items-center gap-2" style={{ fontSize: '16px' }}>
              <i className="bi bi-clock-history text-warning"></i>
              Sirkulasi Memerlukan Tindakan
            </h5>
            <p className="text-muted mb-4" style={{ fontSize: '12px', lineHeight: 1.5 }}>
              Berikut adalah daftar peminjaman aktif saat ini. Anda dapat mengklik tombol <strong>Pilih</strong> untuk mengisi form pengembalian sebelah kiri secara otomatis.
            </p>
            
            <div className="d-flex flex-column gap-2 overflow-auto" style={{ maxHeight: '350px', paddingRight: '5px' }}>
              {loans.map(l => {
                const isOverdue = l.status === 'terlambat' || l.denda > 0;
                return (
                  <div key={l.id} className="p-3 rounded-4 d-flex justify-content-between align-items-center" 
                       style={{ 
                         backgroundColor: isOverdue ? '#fff5f5' : '#f8fafc', 
                         border: isOverdue ? '1px solid #fee2e2' : '1px solid #f1f5f9' 
                       }}>
                    <div style={{ maxWidth: '72%' }}>
                      <div className="d-flex align-items-center gap-2 mb-1">
                        <span className="fw-bold text-dark text-truncate" style={{ fontSize: '13.5px', maxWidth: '160px' }}>{l.nama_anggota}</span>
                        {isOverdue && (
                          <span className="badge rounded-pill fw-bold" style={{ backgroundColor: '#fee2e2', color: '#ef4444', fontSize: '9px', padding: '3px 8px' }}>
                            Terlambat
                          </span>
                        )}
                      </div>
                      <div className="text-muted text-truncate" style={{ fontSize: '12px', maxWidth: '240px' }} title={l.judul_buku}>{l.judul_buku}</div>
                      <div className="text-muted mt-1" style={{ fontSize: '10.5px' }}>
                        <i className="bi bi-calendar-event me-1"></i>Tenggat: {formatDate(l.tgl_tenggat)}
                      </div>
                    </div>
                    
                    <div className="d-flex flex-column align-items-end gap-2">
                      {l.denda > 0 && (
                        <span className="fw-extrabold text-danger" style={{ fontSize: '12px', fontWeight: 800 }}>
                          Rp {l.denda.toLocaleString('id-ID')}
                        </span>
                      )}
                      <button 
                        type="button" 
                        className="btn btn-sm rounded-3 px-3 py-1 fw-bold text-nowrap" 
                        style={{ 
                          fontSize: '11px', 
                          backgroundColor: '#eff6ff', 
                          color: '#2563eb', 
                          border: '1px solid #dbeafe'
                        }}
                        onClick={() => setLoanId(String(l.id))}
                      >
                        Pilih
                      </button>
                    </div>
                  </div>
                );
              })}
              
              {loans.length === 0 && (
                <div className="text-center text-muted py-5 my-auto">
                  <i className="bi bi-check-circle text-success fs-1 d-block mb-3"></i>
                  <span className="fw-semibold">Semua sirkulasi bersih!</span>
                  <p className="text-muted mt-1" style={{ fontSize: '12px' }}>Tidak ada peminjaman buku aktif yang perlu dikembalikan saat ini.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
