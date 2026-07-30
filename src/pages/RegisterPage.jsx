import React, { useState } from 'react';

function RegisterPage({ setPage }) {
  const [form, setForm] = useState({ nim:"", nama:"", email:"", prodi:"", angkatan:"", password:"", konfirmasi:"" });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function set(k, v) { setForm(p => ({...p, [k]:v})); }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.password !== form.konfirmasi) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nim: form.nim,
          nama: form.nama,
          email: form.email,
          prodi: form.prodi,
          angkatan: parseInt(form.angkatan),
          password: form.password
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Registrasi gagal.");
      }

      setSuccess(true);
      setTimeout(() => setPage("login"), 2000);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
    }
  }

  return (
    <div className="auth-wrap" style={{ flexDirection: 'row-reverse' }}>
      <div className="auth-left" style={{ 
        position: 'relative', 
        backgroundImage: "linear-gradient(rgba(30, 38, 56, 0.85), rgba(30, 38, 56, 0.85)), url('/bookshelf.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '60px'
      }}>
        {/* Logo di pojok kanan atas (tercermin) */}
        <div style={{ position: 'absolute', top: '40px', right: '60px' }}>
          <img src="/logo.png" alt="Lexora Logo" style={{ maxWidth: '140px', height: 'auto' }} />
        </div>

        {/* Teks di tengah */}
        <div style={{ maxWidth: '520px' }}>
          <h1 style={{ color: '#fff', fontSize: '44px', fontWeight: '800', lineHeight: '1.25', marginBottom: '16px' }}>
            Temukan Dunia Baru Melalui Lembaran Buku.
          </h1>
          <p style={{ color: '#cbd5e1', fontSize: '18px', fontWeight: '500', margin: 0 }}>
            Borrow. Read. Repeat.
          </p>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-box">
          <h4 style={{fontWeight:700,color:"#1e2638",marginBottom:4}}>Daftar Akun Baru</h4>
          <p style={{fontSize:12,color:"#888",marginBottom:20}}>Isi data diri mahasiswa untuk membuat akun.</p>

          {error && (
            <div className="alert alert-danger py-2 px-3 mb-3" style={{fontSize:12}}>
              <i className="bi bi-exclamation-circle me-2" />
              {error}
            </div>
          )}

          {/* Conditional rendering sukses */}
          {success ? (
            <div className="text-center py-4">
              <i className="bi bi-check-circle-fill" style={{fontSize:48,color:"#1a6b3c"}} />
              <p className="mt-3 fw-semibold" style={{color:"#1e2638"}}>Pendaftaran berhasil!</p>
              <p style={{fontSize:12,color:"#888"}}>Mengalihkan ke halaman login...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="row g-2 mb-2">
                <div className="col-6">
                  <label className="form-label fw-semibold" style={{fontSize:12,color:"#555"}}>NIM</label>
                  <input type="text" className="form-control form-control-sm" placeholder="Contoh: 220101001"
                    value={form.nim} onChange={e => set("nim", e.target.value)} required />
                </div>
                <div className="col-6">
                  <label className="form-label fw-semibold" style={{fontSize:12,color:"#555"}}>Nama Lengkap</label>
                  <input type="text" className="form-control form-control-sm" placeholder="Nama lengkap"
                    value={form.nama} onChange={e => set("nama", e.target.value)} required />
                </div>
              </div>
              <div className="mb-2">
                <label className="form-label fw-semibold" style={{fontSize:12,color:"#555"}}>Email Akademik</label>
                <input type="email" className="form-control form-control-sm" placeholder="nama@student.univ.ac.id"
                  value={form.email} onChange={e => set("email", e.target.value)} required />
              </div>
              <div className="row g-2 mb-2">
                <div className="col-6">
                  <label className="form-label fw-semibold" style={{fontSize:12,color:"#555"}}>Program Studi</label>
                  <input type="text" className="form-control form-control-sm" placeholder="Teknik Informatika"
                    value={form.prodi} onChange={e => set("prodi", e.target.value)} required />
                </div>
                <div className="col-6">
                  <label className="form-label fw-semibold" style={{fontSize:12,color:"#555"}}>Angkatan</label>
                  <input type="number" className="form-control form-control-sm" placeholder="Contoh: 2022"
                    value={form.angkatan} onChange={e => set("angkatan", e.target.value)} required />
                </div>
              </div>
              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label fw-semibold" style={{fontSize:12,color:"#555"}}>Password</label>
                  <input type="password" className="form-control form-control-sm" placeholder="••••••••"
                    value={form.password} onChange={e => set("password", e.target.value)} required />
                </div>
                <div className="col-6">
                  <label className="form-label fw-semibold" style={{fontSize:12,color:"#555"}}>Konfirmasi</label>
                  <input type="password" className="form-control form-control-sm" placeholder="••••••••"
                    value={form.konfirmasi} onChange={e => set("konfirmasi", e.target.value)} required />
                </div>
              </div>
              <button type="submit" className="btn btn-lexora w-100 justify-content-center fw-bold mb-2">Daftar Sekarang</button>
              <div className="text-center" style={{fontSize:12,color:"#888"}}>
                Sudah punya akun?{" "}
                <span style={{color:"#185FA5",cursor:"pointer"}} onClick={() => setPage("login")}>Login</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;
