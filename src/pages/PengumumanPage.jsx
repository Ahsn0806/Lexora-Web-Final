import React, { useState } from 'react';
import { db } from '../data/mockData';

function PengumumanPage({ setPage, role }) {
  const [detail, setDetail] = useState(null);
  // Retrieve announcements dynamically from mock database
  const anns = db.getAnnouncements();

  if (detail) return (
    <main className="container-fluid py-4">
      <button className="btn btn-sm btn-outline-secondary mb-3" onClick={() => setDetail(null)}>
        <i className="bi bi-arrow-left me-1" /> Kembali
      </button>
      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-4">
          <h5 style={{fontWeight:700, color:"#1e2638"}}>{detail.judul}</h5>
          <p style={{fontSize:12, color:"#aaa", marginBottom:16}}>
            <i className="bi bi-calendar3 me-1" />{detail.tgl} · {detail.kategori || "Pengumuman"} · Admin Lexora
          </p>
          <p style={{fontSize:14, color:"#444", lineHeight:1.8, whiteSpace: 'pre-line'}}>{detail.isi}</p>
        </div>
      </div>
    </main>
  );

  return (
    <main className="container-fluid py-4">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div className="page-label" style={{marginBottom:0}}>Berita & Pengumuman</div>
        {role === "admin" && (
          <button className="btn btn-lexora btn-lexora-sm rounded-3" onClick={() => setPage('admin-tambah-pengumuman')}>
            <i className="bi bi-pencil-square me-1" /> Tulis Berita
          </button>
        )}
      </div>

      {anns.map(a => (
        <div key={a.id} className="ann-card" onClick={() => setDetail(a)} style={{cursor:"pointer"}}>
          <div className="ann-pin" style={{background: a.pin ? "#1e2638" : "#e2e5ed"}} />
          <div style={{flex:1}}>
            <div style={{fontSize:13, fontWeight:600, color:"#1e2638", marginBottom:4}}>{a.judul}</div>
            <div style={{fontSize:12, color:"#888", lineHeight:1.5, marginBottom:6}}>
              {a.isi.substring(0, 80)}...
            </div>
            <div style={{fontSize:11, color:"#aaa"}}>
              {a.pin && <><i className="bi bi-pin-angle me-1" />Disematkan · </>}
              <i className="bi bi-calendar-event me-1" />{a.tgl}
            </div>
          </div>
          <i className="bi bi-chevron-right" style={{color:"#ccc", alignSelf:"center"}} />
        </div>
      ))}
      {anns.length === 0 && (
        <div className="text-center text-muted py-5 bg-white rounded-3 shadow-sm">
          <i className="bi bi-megaphone fs-1 d-block mb-2 text-secondary"></i>
          Belum ada pengumuman atau berita saat ini.
        </div>
      )}
    </main>
  );
}

export default PengumumanPage;
