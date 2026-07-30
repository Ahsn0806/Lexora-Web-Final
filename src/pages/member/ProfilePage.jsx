import React from 'react';
import { db } from '../../data/mockData';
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
  const members = db.getMembers();
  return members[0]; // Farhan Syah as default active logged-in member
};

export default function ProfilePage({ setPage }) {
  const [profile, setProfile] = React.useState(null);

  React.useEffect(() => {
    async function fetchProfile() {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;
        const res = await fetch('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (data.success) {
          setProfile(data.data);
          localStorage.setItem('user', JSON.stringify(data.data));
        }
      } catch (err) {
        console.error('Gagal mengambil data profil:', err);
      }
    }
    fetchProfile();
  }, []);

  const user = profile || getActiveUser();
  const fines = db.getFines().filter(f => f.nim === user.nim);
  const activeLoans = db.getLoans().filter(l => l.nim === user.nim && l.status === 'aktif');
  
  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Profil Anggota</div>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 text-center p-4" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f6f8fb 100%)' }}>
            <div className="d-flex justify-content-center mb-3">
              <div className="user-avatar rounded-circle bg-primary text-white d-flex align-items-center justify-content-center shadow" style={{ width: '100px', height: '100px', fontSize: '2.5rem', fontWeight: 'bold' }}>
                {user.avatar}
              </div>
            </div>
            <h4 className="fw-bold mb-1">{user.nama}</h4>
            <span className="badge bg-primary-subtle text-primary mb-3 px-3 py-2 rounded-pill fw-semibold">{user.nim}</span>
            <hr />
            <div className="text-start">
              <div className="mb-2 text-sm text-muted"><strong>Prodi:</strong> {user.prodi}</div>
              <div className="mb-2 text-sm text-muted"><strong>Angkatan:</strong> {user.angkatan}</div>
              <div className="mb-2 text-sm text-muted"><strong>Status Keanggotaan:</strong> <span className="badge bg-success rounded-pill">Aktif</span></div>
              <div className="mb-2 text-sm text-muted"><strong>Tanggal Bergabung:</strong> {formatDate(user.tglBergabung || user.tgl_bergabung)}</div>
            </div>
            <button className="btn btn-lexora w-100 mt-4 rounded-3" onClick={() => setPage('halaman-edit-profil')}>
              <i className="bi bi-pencil-square me-2"></i> Edit Profil
            </button>
          </div>
        </div>
        <div className="col-md-8">
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
                <h5 className="fw-bold mb-3"><i className="bi bi-book-half text-primary me-2"></i> Sirkulasi Pinjaman</h5>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h2 className="fw-bold mb-0 text-primary">{activeLoans.length}</h2>
                    <small className="text-muted">Buku Sedang Dipinjam</small>
                  </div>
                  <button className="btn btn-light rounded-circle" onClick={() => setPage('peminjaman-aktif')}>
                    <i className="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
                <h5 className="fw-bold mb-3"><i className="bi bi-wallet2 text-danger me-2"></i> Akumulasi Denda</h5>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h2 className="fw-bold mb-0 text-danger">Rp {(user.dendaSirkulasi || user.denda_sirkulasi || 0).toLocaleString()}</h2>
                    <small className="text-muted">Belum Dibayar</small>
                  </div>
                  <button className="btn btn-light rounded-circle" onClick={() => setPage('aturan-denda')}>
                    <i className="bi bi-question-circle"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="card border-0 shadow-sm rounded-4 p-4 bg-white">
            <h5 className="fw-bold mb-3">Kartu Anggota Digital</h5>
            <div className="card border-0 p-4 rounded-4 shadow-sm text-white" style={{ background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', maxWidth: '400px' }}>
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div>
                  <h5 className="fw-bold mb-0">LEXORA LIBRARY</h5>
                  <small style={{ opacity: 0.8 }}>E-Card Universitas</small>
                </div>
                <i className="bi bi-bookmark-fill fs-3"></i>
              </div>
              <div className="mb-4">
                <h6 className="mb-1" style={{ letterSpacing: '1px', textTransform: 'uppercase' }}>{user.nama}</h6>
                <div style={{ fontSize: '14px', opacity: 0.9 }}>NIM. {user.nim}</div>
              </div>
              <div className="d-flex justify-content-between align-items-end">
                <div style={{ fontSize: '12px', opacity: 0.7 }}>Valid Thru: Permanent</div>
                <div className="bg-white p-2 rounded-2 shadow-sm d-flex align-items-center justify-content-center">
                  <div className="d-flex gap-1 align-items-center">
                    {[2,4,1,3,2,4,1,2,3,1,4].map((w, i) => (
                      <div key={i} className="bg-dark" style={{ width: `${w}px`, height: '24px' }}></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
