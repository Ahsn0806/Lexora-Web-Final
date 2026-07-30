import React, { useState, useEffect } from 'react';
import StatusBadge from '../components/StatusBadge';

function KelolaAnggotaPage({ setPage, setSelectedNim }) {
  const [members, setMembers] = useState([]);
  const [filter, setFilter] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMembers = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:5000/api/users", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal memuat data anggota.");
      }
      setMembers(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const filtered = filter === "Semua" ? members : members.filter(m => m.status === filter.toLowerCase());

  const handleView = (nim) => {
    setSelectedNim(nim);
    setPage('admin-detail-anggota');
  };

  const handleEdit = (nim) => {
    setSelectedNim(nim);
    setPage('admin-edit-anggota');
  };

  const handleDeactivate = (nim) => {
    setSelectedNim(nim);
    setPage('admin-nonaktifkan-anggota');
  };

  const handleDelete = async (nim, nama) => {
    if (!window.confirm(`Apakah Anda yakin ingin menghapus anggota "${nama}" (NIM: ${nim})? Aksi ini akan menghapus seluruh data peminjaman, denda, dan reservasi terkait!`)) return;
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:5000/api/users/${nim}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Gagal menghapus anggota.");
      }
      setMembers(prev => prev.filter(m => m.nim !== nim));
      alert("Anggota berhasil dihapus.");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container-fluid py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Memuat data anggota...</p>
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

  return (
    <main className="container-fluid py-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="page-label" style={{marginBottom:0}}>Kelola Anggota</div>
        <button className="btn btn-lexora btn-lexora-sm rounded-3" onClick={() => setPage('admin-tambah-anggota')}>
          <i className="bi bi-person-plus me-1" /> Tambah Anggota
        </button>
      </div>
      <div className="chip-row mb-3">
        {["Semua","Aktif","Nonaktif"].map(f => (
          <button key={f} type="button"
            className={`chip ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="card border-0 shadow-sm rounded-3">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table lexora-table mb-0">
              <thead><tr><th>Nama</th><th>Email</th><th>NIM</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                {filtered.map(m => (
                  <tr key={m.nim}>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <div className="user-avatar" style={{width:28,height:28,fontSize:11, background: '#cbd5e1', color: '#334155'}}>
                          {m.avatar}
                        </div>
                        <span style={{fontWeight:500}}>{m.nama}</span>
                      </div>
                    </td>
                    <td style={{fontSize:12}}>{m.email}</td>
                    <td style={{fontSize:12}}>{m.nim}</td>
                    <td><StatusBadge status={m.status} /></td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm p-0" style={{color:"#185FA5",background:"none",border:"none"}} onClick={() => handleView(m.nim)} title="Detail Profil">
                          <i className="bi bi-eye" style={{fontSize:15}} />
                        </button>
                        <button className="btn btn-sm p-0" style={{color:"#555",background:"none",border:"none"}} onClick={() => handleEdit(m.nim)} title="Edit Profil">
                          <i className="bi bi-pencil-square" style={{fontSize:15}} />
                        </button>
                        <button 
                          className="btn btn-sm p-0" 
                          style={{color: m.status === 'aktif' ? "#e2a100" : "#198754", background:"none", border:"none"}} 
                          onClick={() => handleDeactivate(m.nim)} 
                          title={m.status === 'aktif' ? "Nonaktifkan Anggota" : "Aktifkan Anggota"}
                        >
                          <i className={`bi ${m.status === 'aktif' ? 'bi-person-x' : 'bi-person-check'}`} style={{fontSize:15}} />
                        </button>
                        <button 
                          className="btn btn-sm p-0" 
                          style={{color: "#dc3545", background:"none", border:"none"}} 
                          onClick={() => handleDelete(m.nim, m.nama)} 
                          title="Hapus Anggota"
                        >
                          <i className="bi bi-trash" style={{fontSize:15}} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan="5" className="text-center text-muted py-4">Tidak ada data anggota.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}

export default KelolaAnggotaPage;
