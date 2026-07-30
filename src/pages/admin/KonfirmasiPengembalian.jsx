import React from 'react';
import { formatDate } from '../../utils/format';

export default function KonfirmasiPengembalian({ setPage, selectedReceipt }) {
  const r = selectedReceipt || { id: 'N/A', namaAnggota: 'Anggota', judulBuku: 'Buku', tglPinjam: '2026-05-10', denda: 0 };

  return (
    <main className="container-fluid py-4 d-flex justify-content-center">
      <div className="card border-0 shadow-lg rounded-4 p-5 text-center bg-white" style={{ maxWidth: '500px', width: '100%' }}>
        <div className="mb-3">
          <div className="d-inline-flex align-items-center justify-content-center bg-success-subtle text-success rounded-circle" style={{ width: '80px', height: '80px' }}>
            <i className="bi bi-bookmark-check-fill fs-1"></i>
          </div>
        </div>
        <h3 className="fw-bold text-dark mb-1">Pengembalian Sukses!</h3>
        <p className="text-muted text-sm mb-4">Buku fisik telah diterima oleh admin sirkulasi perpustakaan Lexora.</p>
        
        <div className="bg-light p-4 rounded-4 text-start mb-4 border border-dashed">
          <div className="d-flex justify-content-between mb-2 text-sm"><span className="text-muted">Nama Anggota</span><span className="fw-bold">{r.namaAnggota}</span></div>
          <div className="d-flex justify-content-between mb-2 text-sm"><span className="text-muted">Judul Buku</span><span className="fw-bold">{r.judulBuku}</span></div>
          <div className="d-flex justify-content-between mb-2 text-sm"><span className="text-muted">Tanggal Pinjam</span><span className="fw-bold">{formatDate(r.tglPinjam)}</span></div>
          <div className="d-flex justify-content-between text-sm"><span className="text-muted">Denda Keterlambatan</span><span className={`fw-bold ${r.denda > 0 ? 'text-danger' : 'text-success'}`}>Rp {r.denda.toLocaleString()}</span></div>
        </div>
        
        <button className="btn btn-lexora w-100 rounded-3 py-2" onClick={() => setPage('kelola-peminjaman')}>
          Selesai & Kembali
        </button>
      </div>
    </main>
  );
}
