import React, { useState } from 'react';
import { db } from '../../data/mockData';

export default function LaporanDendaPage({ setPage }) {
  const [finesList, setFinesList] = useState(db.getFines());
  
  const totalDenda = finesList.reduce((acc, curr) => acc + curr.jumlah, 0);
  const totalLunas = finesList.filter(x => x.status === 'lunas').reduce((acc, curr) => acc + curr.jumlah, 0);

  const handlePelunasan = (fineId) => {
    const updated = finesList.map(f => {
      if (f.id === fineId) return { ...f, status: 'lunas' };
      return f;
    });
    
    // Save to fines database
    db.saveFines(updated);
    
    // Deduct the member's dendaSirkulasi in database
    const selectedFine = finesList.find(f => f.id === fineId);
    if (selectedFine) {
      const members = db.getMembers();
      const updatedMembers = members.map(m => {
        if (m.nim === selectedFine.nim) {
          return { ...m, dendaSirkulasi: Math.max(0, m.dendaSirkulasi - selectedFine.jumlah) };
        }
        return m;
      });
      db.saveMembers(updatedMembers);
    }

    setFinesList(updated);
  };

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-3">Laporan Finansial Denda Perpustakaan</div>
      <p className="text-muted text-sm mb-4">Statistik kas keuangan denda keterlambatan buku.</p>
      
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold text-danger mb-3">Akumulasi Seluruh Denda</h5>
            <h2 className="fw-bold text-dark mb-1">Rp {totalDenda.toLocaleString('id-ID')}</h2>
            <small className="text-muted">Total denda terdaftar di sistem</small>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold text-success mb-3">Denda Telah Lunas</h5>
            <h2 className="fw-bold text-success mb-1">
              Rp {totalLunas.toLocaleString('id-ID')}
            </h2>
            <small className="text-muted">Telah diverifikasi oleh bendahara perpustakaan</small>
          </div>
        </div>
      </div>

      {/* Table of who has outstanding / paid fines */}
      <div className="card border-0 shadow-sm rounded-3 mt-4">
        <div className="card-body p-0">
          <div className="px-4 pt-4 pb-2">
            <h5 className="fw-bold text-dark mb-0" style={{ fontSize: '16px' }}>Daftar Tagihan Denda</h5>
          </div>
          <div className="table-responsive">
            <table className="table lexora-table mb-0">
              <thead>
                <tr>
                  <th>NO</th>
                  <th>NIM & ANGGOTA</th>
                  <th>BUKU</th>
                  <th>TANGGAL</th>
                  <th>NOMINAL</th>
                  <th>STATUS</th>
                  <th>TINDAKAN</th>
                </tr>
              </thead>
              <tbody>
                {finesList.map((f, i) => (
                  <tr key={f.id}>
                    <td style={{ color: '#aaa' }}>{i + 1}</td>
                    <td style={{ fontWeight: 500 }}>
                      <div>{f.namaAnggota}</div>
                      <small className="text-muted" style={{ fontWeight: 400, fontSize: '11.5px' }}>NIM: {f.nim}</small>
                    </td>
                    <td>{f.judulBuku}</td>
                    <td>{f.tglDenda}</td>
                    <td style={{ fontWeight: 600 }}>
                      Rp {f.jumlah.toLocaleString('id-ID')}
                    </td>
                    <td>
                      {f.status === 'lunas' ? (
                        <span className="badge rounded-pill fw-bold" style={{ backgroundColor: '#dcfce7', color: '#16a34a', fontSize: '10px', padding: '4px 10px' }}>
                          Lunas
                        </span>
                      ) : (
                        <span className="badge rounded-pill fw-bold" style={{ backgroundColor: '#fee2e2', color: '#dc2626', fontSize: '10px', padding: '4px 10px' }}>
                          Belum Bayar
                        </span>
                      )}
                    </td>
                    <td>
                      {f.status === 'belum-bayar' ? (
                        <button 
                          type="button"
                          className="btn btn-sm rounded-3 px-3 py-1 fw-bold text-nowrap" 
                          style={{ 
                            fontSize: '11px', 
                            backgroundColor: '#dcfce7', 
                            color: '#15803d', 
                            border: '1px solid #bbf7d0'
                          }}
                          onClick={() => handlePelunasan(f.id)}
                        >
                          Pelunasan
                        </button>
                      ) : (
                        <span className="text-muted fw-semibold" style={{ fontSize: '12px' }}>
                          Selesai <i className="bi bi-check-lg text-success ms-0.5"></i>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
