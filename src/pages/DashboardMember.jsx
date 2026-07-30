import React, { useState, useEffect } from 'react';
import StatusBadge from '../components/StatusBadge';
import { formatDate } from '../utils/format';

// Helper to get active user details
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

function DashboardMember({ setPage, setSelectedBook }) {
  const user = getActiveUser();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchStats() {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:5000/api/dashboard/member", {
          headers: {
            "Authorization": `Bearer ${token}`
          }
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Gagal memuat dashboard.");
        }
        setStats(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (user.nim) {
      fetchStats();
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
        <p className="mt-2 text-muted">Memuat data dashboard...</p>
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

  const recentLoans = stats?.recent_loans || [];
  const sedangDipinjam = recentLoans.filter(l => l.tgl_kembali === null);
  const riwayatSelesai = recentLoans.filter(l => l.tgl_kembali !== null);

  const countDipinjam = stats?.peminjaman_aktif || 0;
  const countJatuhTempo = sedangDipinjam.filter(l => new Date(l.tgl_tenggat) < new Date()).length;
  const countTotalRiwayat = stats?.total_riwayat || 0;
  const totalDenda = stats?.total_denda || 0;

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-2">Dashboard Anggota</div>
      <p className="text-muted text-sm mb-4">Selamat datang kembali, <strong>{user.nama}</strong>! Berikut adalah ringkasan aktivitas literasi Anda hari ini.</p>

      {/* Stat cards */}
      <div className="row g-3 mb-4">
        {[
          { icon:"bi-book-half", color:"#185FA5", val:countDipinjam, lbl:"Sedang Dipinjam", pageKey: "peminjaman-aktif" },
          { icon:"bi-clock",     color:"#c47d00", val:countJatuhTempo, lbl:"Jatuh Tempo", pageKey: "notifikasi-jatuh-tempo" },
          { icon:"bi-clock-history", color:"#1a7a4a", val:countTotalRiwayat, lbl:"Total Riwayat", pageKey: "peminjaman-aktif" },
          { icon:"bi-receipt",   color:"#9b2626", val:`Rp ${totalDenda.toLocaleString('id-ID')}`, lbl:"Denda Aktif", pageKey: "aturan-denda" },
        ].map((s,i) => (
          <div className="col-6 col-md-3" key={i} style={{ cursor: 'pointer' }} onClick={() => setPage(s.pageKey)}>
            <div className="stat-card h-100 d-flex flex-column justify-content-between shadow-sm border-0">
              <div>
                <i className={`bi ${s.icon} stat-icon`} style={{color:s.color}} />
                <div className="stat-val mt-2">{s.val}</div>
              </div>
              <div className="stat-lbl mt-2 text-muted">{s.lbl}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-3">
        {/* Sedang dipinjam */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
            <div className="card-body d-flex flex-column p-4">
              <h6 className="fw-bold mb-3 text-dark">
                <i className="bi bi-book-half me-2 text-primary" /> Buku Sedang Dipinjam
              </h6>
              <div className="flex-grow-1 d-flex flex-column justify-content-center">
                {sedangDipinjam.length === 0 ? (
                  <div className="empty-state py-4 text-center text-muted">
                    <i className="bi bi-inbox fs-2 mb-2 d-block" />
                    <p className="mb-0 text-sm">Tidak ada buku yang sedang dipinjam</p>
                  </div>
                ) : sedangDipinjam.map(l => (
                  <div key={l.id} className="d-flex gap-3 align-items-center py-3 border-bottom">
                    <div style={{width:40,height:54,background:'#e8edf5',borderRadius:6,
                      display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                      <i className="bi bi-book text-primary" />
                    </div>
                    <div className="flex-grow-1">
                      <div style={{fontSize:13,fontWeight:600,color:"#1e2638"}}>{l.judul_buku}</div>
                      <div style={{fontSize:11,color:"#c47d00"}}>Tenggat: {formatDate(l.tgl_tenggat)}</div>
                    </div>
                    <StatusBadge status={new Date(l.tgl_tenggat) < new Date() ? 'terlambat' : 'dipinjam'} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Riwayat */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100 bg-white">
            <div className="card-body d-flex flex-column p-4">
              <h6 className="fw-bold mb-3 text-dark">
                <i className="bi bi-clock-history me-2 text-success" /> Riwayat Pengembalian Selesai
              </h6>
              <div className="flex-grow-1">
                <div className="table-responsive">
                  <table className="table lexora-table mb-0">
                    <thead>
                      <tr><th>Buku</th><th>Tgl Kembali</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {riwayatSelesai.slice(0, 3).map(r => (
                        <tr key={r.id}>
                          <td style={{ fontWeight: 500 }}>{r.judul_buku}</td>
                          <td>{formatDate(r.tgl_kembali)}</td>
                          <td><StatusBadge status="tersedia" /></td>
                        </tr>
                      ))}
                      {riwayatSelesai.length === 0 && (
                        <tr><td colSpan="3" className="text-center text-muted py-4">Belum ada riwayat pengembalian.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default DashboardMember;
