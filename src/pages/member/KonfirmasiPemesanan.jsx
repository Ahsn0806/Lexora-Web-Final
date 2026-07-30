import React from 'react';

export default function KonfirmasiPemesanan({ setPage, lastReceipt }) {
  const receipt = lastReceipt || { id: 'N/A', judulBuku: 'Buku', tglPinjam: '2026-05-24', tglTenggat: '2026-05-31' };
  
  return (
    <main className="container-fluid py-4 d-flex justify-content-center">
      <div className="card border-0 shadow-lg rounded-4 p-5 text-center bg-white" style={{ maxWidth: '500px', width: '100%' }}>
        <div className="mb-3">
          <div className="d-inline-flex align-items-center justify-content-center bg-success-subtle text-success rounded-circle" style={{ width: '80px', height: '80px' }}>
            <i className="bi bi-check2-all fs-1"></i>
          </div>
        </div>
        <h3 className="fw-bold text-dark mb-1">Peminjaman Berhasil!</h3>
        <p className="text-muted text-sm mb-4">Pemesanan buku Anda telah dikonfirmasi dan terdaftar di sistem sirkulasi Lexora.</p>
        
        <div className="bg-light p-4 rounded-4 text-start mb-4 border border-dashed">
          <div className="d-flex justify-content-between mb-2 text-sm">
            <span className="text-muted">ID Transaksi</span>
            <span className="fw-bold">{receipt.id}</span>
          </div>
          <div className="d-flex justify-content-between mb-2 text-sm">
            <span className="text-muted">Judul Buku</span>
            <span className="fw-bold text-truncate" style={{ maxWidth: '200px' }}>{receipt.judulBuku}</span>
          </div>
          <div className="d-flex justify-content-between mb-2 text-sm">
            <span className="text-muted">Tanggal Pinjam</span>
            <span className="fw-bold">{receipt.tglPinjam}</span>
          </div>
          <div className="d-flex justify-content-between text-sm">
            <span className="text-muted">Tenggat Kembali</span>
            <span className="fw-bold text-danger">{receipt.tglTenggat}</span>
          </div>
        </div>
        
        <div className="alert alert-info border-0 text-start text-xs rounded-3 p-3 mb-4">
          <i className="bi bi-info-circle-fill me-2"></i>
          Silakan ambil buku fisik di loker sirkulasi perpustakaan dengan menunjukkan kartu anggota digital Anda.
        </div>
        
        <button className="btn btn-lexora w-100 rounded-3 py-2 fw-semibold" onClick={() => setPage('peminjaman-aktif')}>
          Lihat Buku Saya
        </button>
      </div>
    </main>
  );
}
