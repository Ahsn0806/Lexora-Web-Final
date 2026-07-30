import React from 'react';

function Topbar({ setSidebarOpen }) {
  return (
    <header className="topbar">
      {/* Hamburger mobile */}
      <button
        className="btn d-md-none me-2 p-1"
        style={{color:"#555", border:"none", background:"transparent"}}
        onClick={() => setSidebarOpen(p => !p)}
      >
        <i className="bi bi-list" style={{fontSize:22}} />
      </button>
      <span className="fw-bold d-md-none" style={{fontSize: 16, color: "#1e2638"}}>Lexora Library</span>

      {/* Reload button */}
      <button 
        className="btn ms-auto d-flex align-items-center gap-2 px-3 py-1.5 rounded-3 border-0 bg-light text-secondary text-sm"
        style={{ fontSize: '13px', fontWeight: '500', transition: 'all 0.2s', cursor: 'pointer' }}
        onClick={() => window.location.reload()}
        title="Muat Ulang Halaman"
      >
        <i className="bi bi-arrow-clockwise"></i>
        <span className="d-none d-sm-inline">Reload</span>
      </button>
    </header>
  );
}

export default Topbar;
