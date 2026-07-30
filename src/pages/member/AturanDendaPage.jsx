import React from 'react';
import { db } from '../../data/mockData';

export default function AturanDendaPage({ setPage }) {
  const settings = db.getSettings();

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-3">Aturan Sirkulasi & Denda Resmi</div>
      <p className="text-muted text-sm mb-4">Berikut adalah kebijakan sanksi administrasi perpustakaan Universitas Lexora untuk dipatuhi.</p>
      
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold mb-3 text-primary"><i className="bi bi-clock-history me-2"></i> Batas Waktu & Keterlambatan</h5>
            <ol className="text-sm text-muted leading-relaxed pe-3">
              <li className="mb-2">Maksimal durasi peminjaman buku adalah <strong>{settings.maxHariPinjam} Hari</strong> sejak pengambilan fisik dilakukan.</li>
              <li className="mb-2">Anggota berhak memperpanjang masa pinjam 1 kali secara mandiri jika buku tidak berada dalam antrean reservasi oleh orang lain.</li>
              <li className="mb-2">Buku yang terlambat dikembalikan dikenakan denda keterlambatan sebesar <strong>Rp {settings.dendaPerHari.toLocaleString()} per hari</strong> per buku.</li>
            </ol>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold mb-3 text-danger"><i className="bi bi-shield-slash me-2"></i> Kerusakan & Kehilangan Buku</h5>
            <ol className="text-sm text-muted leading-relaxed pe-3">
              <li className="mb-2">Anggota wajib menjaga keutuhan buku fisik (tidak mencoret, merobek, atau melipat lembaran buku).</li>
              <li className="mb-2">Buku yang rusak ringan (misal cover terkelupas) dikenakan denda perbaikan sebesar <strong>Rp 10.000</strong>.</li>
              <li className="mb-2">Buku yang hilang atau rusak parah (lembaran lepas/basah) wajib diganti dengan buku baru yang berjudul sama atau denda uang senilai harga buku pasar.</li>
            </ol>
          </div>
        </div>
      </div>
    </main>
  );
}
