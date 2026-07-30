import React from 'react';

export default function LogoutConfirmPage({ setPage, setRole }) {
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setRole('member');
    setPage('login');
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg p-5 border-0 rounded-4 text-center" style={{ maxWidth: '450px', width: '100%' }}>
        <div className="mb-3">
          <div className="d-inline-flex align-items-center justify-content-center bg-danger-subtle text-danger rounded-circle" style={{ width: '80px', height: '80px' }}>
            <i className="bi bi-box-arrow-right fs-1"></i>
          </div>
        </div>
        <h3 className="fw-bold text-dark mb-2">Konfirmasi Keluar</h3>
        <p className="text-muted mb-4">Apakah Anda yakin ingin keluar dari sistem perpustakaan Lexora? Sesi aktif Anda akan diakhiri.</p>
        
        <div className="d-grid gap-2">
          <button className="btn btn-danger py-2 rounded-3 fw-semibold" onClick={handleLogout}>
            Ya, Keluar Sekarang
          </button>
          <button className="btn btn-light py-2 rounded-3 text-secondary border fw-semibold" onClick={() => setPage('dashboard')}>
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}
