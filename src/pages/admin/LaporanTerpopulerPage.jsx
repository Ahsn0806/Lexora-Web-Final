import React from 'react';

export default function LaporanTerpopulerPage({ setPage }) {
  const popularData = [
    { id: 1, judul: "Bumi Manusia", count: 18 },
    { id: 2, judul: "Fisika Dasar Jilid 1", count: 14 },
    { id: 3, judul: "Laskar Pelangi", count: 11 },
    { id: 4, judul: "Matematika Diskrit", count: 8 },
    { id: 5, judul: "Pemrograman Web", count: 5 }
  ];

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-3">Laporan Buku Terpopuler</div>
      <p className="text-muted text-sm mb-4">Analisis daftar buku dengan jumlah keterbacaan tertinggi oleh civitas akademika.</p>
      
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: '650px' }}>
        <h5 className="fw-bold mb-4" style={{ color: '#1e2638', fontSize: '18px' }}>Buku Terpopuler (Top 5)</h5>
        
        <div className="d-flex flex-column gap-3 py-2">
          {popularData.map((b) => {
            const percentage = (b.count / 18) * 100;

            return (
              <div key={b.id} className="d-flex align-items-center">
                {/* Judul Buku (Kiri - Align Right) */}
                <div style={{ 
                  width: '150px', 
                  textAlign: 'right', 
                  paddingRight: '15px', 
                  color: '#4b5563', 
                  fontSize: '14px', 
                  fontWeight: 500 
                }} className="text-truncate" title={b.judul}>
                  {b.judul}
                </div>
                
                {/* Progress Track (Tengah) */}
                <div className="flex-grow-1 rounded-pill" style={{ height: '18px', backgroundColor: '#f1f5f9' }}>
                  <div className="rounded-pill"
                       style={{
                         width: `${percentage}%`,
                         height: '100%',
                         backgroundColor: '#1e2638'
                       }}
                  />
                </div>
                
                {/* Jumlah Peminjaman (Kanan) */}
                <div style={{ 
                  width: '50px', 
                  paddingLeft: '15px', 
                  color: '#9ca3af', 
                  fontSize: '14px' 
                }}>
                  {b.count}x
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
