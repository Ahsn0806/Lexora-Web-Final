import React, { useState } from 'react';
import { db } from '../../data/mockData';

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

export default function EditProfilePage({ setPage }) {
  const user = getActiveUser();
  const [nama, setNama] = useState(user.nama);
  const [email, setEmail] = useState(user.email);
  const [prodi, setProdi] = useState(user.prodi || "");
  const [angkatan, setAngkatan] = useState(user.angkatan || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [alert, setAlert] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setAlert('');
    setError('');

    if (newPassword) {
      if (newPassword.length < 6) {
        setError("Password baru minimal harus 6 karakter.");
        return;
      }
      if (newPassword !== confirmPassword) {
        setError("Konfirmasi password baru tidak cocok.");
        return;
      }
      if (!oldPassword) {
        setError("Password lama wajib diisi untuk mengubah password.");
        return;
      }
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const bodyData = {
        nama,
        email,
        prodi,
        angkatan: parseInt(angkatan) || null
      };

      if (newPassword) {
        bodyData.oldPassword = oldPassword;
        bodyData.newPassword = newPassword;
      }

      const response = await fetch("http://localhost:5000/api/users/profile/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(bodyData)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Gagal memperbarui profil.");
      }

      // Update stored user in localStorage
      localStorage.setItem("user", JSON.stringify(data.data));

      setAlert('Profil Anda berhasil diperbarui!');
      setTimeout(() => {
        setPage('halaman-profil');
      }, 1500);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container-fluid py-4">
      <div className="page-label mb-4">Edit Profil Anda</div>
      <div className="card border-0 shadow-sm rounded-4 p-4 bg-white" style={{ maxWidth: '600px' }}>
        {alert && (
          <div className="alert alert-success border-0 rounded-3 text-center mb-3">
            <i className="bi bi-check-circle me-2"></i> {alert}
          </div>
        )}
        {error && (
          <div className="alert alert-danger border-0 rounded-3 text-center mb-3">
            <i className="bi bi-exclamation-circle me-2"></i> {error}
          </div>
        )}
        
        <form onSubmit={handleSave}>
          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">Nama Lengkap</label>
            <input type="text" className="form-control rounded-3" value={nama} onChange={(e) => setNama(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">Email Student</label>
            <input type="email" className="form-control rounded-3" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="row mb-3">
            <div className="col-md-6 mb-3 mb-md-0">
              <label className="form-label fw-semibold text-muted">Program Studi</label>
              <input type="text" className="form-control rounded-3" value={prodi} onChange={(e) => setProdi(e.target.value)} required />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-semibold text-muted">Angkatan</label>
              <input type="number" className="form-control rounded-3" value={angkatan} onChange={(e) => setAngkatan(e.target.value)} required />
            </div>
          </div>

          <hr className="my-4" />
          <h6 className="fw-bold mb-3 text-dark">
            <i className="bi bi-key-fill me-2 text-warning"></i> Ubah Password (Opsional)
          </h6>
          <div className="mb-3">
            <label className="form-label fw-semibold text-muted">Password Lama</label>
            <input 
              type="password" 
              className="form-control rounded-3" 
              placeholder="Masukkan password saat ini" 
              value={oldPassword} 
              onChange={(e) => setOldPassword(e.target.value)} 
            />
          </div>
          <div className="row mb-4">
            <div className="col-6">
              <label className="form-label fw-semibold text-muted">Password Baru</label>
              <input 
                type="password" 
                className="form-control rounded-3" 
                placeholder="Min. 6 karakter" 
                value={newPassword} 
                onChange={(e) => setNewPassword(e.target.value)} 
              />
            </div>
            <div className="col-6">
              <label className="form-label fw-semibold text-muted">Konfirmasi Password Baru</label>
              <input 
                type="password" 
                className="form-control rounded-3" 
                placeholder="Ulangi password baru" 
                value={confirmPassword} 
                onChange={(e) => setConfirmPassword(e.target.value)} 
              />
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end">
            <button type="button" className="btn btn-light rounded-3 px-4 border" onClick={() => setPage('halaman-profil')} disabled={loading}>Batal</button>
            <button type="submit" className="btn btn-lexora rounded-3 px-4" disabled={loading}>
              {loading ? "Menyimpan..." : "Simpan Perubahan"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
