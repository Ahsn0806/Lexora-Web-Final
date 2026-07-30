import React from 'react';
import { useState } from 'react';

function LoginPage({ setPage, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Email atau password salah.");
      }

      // Simpan token & data user ke localStorage
      localStorage.setItem("token", data.data.token);
      localStorage.setItem("user", JSON.stringify(data.data.user));

      // Set role & redirect
      setRole(data.data.user.role);
      if (data.data.user.role === "admin") {
        setPage("dashboard-admin");
      } else {
        setPage("dashboard");
      }
    } catch (err) {
      setError(err.message || "Gagal menghubungkan ke server.");
    }
  }

  return (
    <div className="auth-wrap">
      {/* Kiri — Brand */}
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
        {/* Logo di pojok kiri atas */}
        <div style={{ position: 'absolute', top: '40px', left: '60px' }}>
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

      {/* Kanan — Form */}
      <div className="auth-right">
        <div className="auth-box">
          <h4 style={{fontWeight:700, color:"#1e2638", marginBottom:4}}>Masuk</h4>
          <p style={{fontSize:12, color:"#888", marginBottom:20}}>
            Gunakan <code>admin@lexora.com</code> untuk masuk sebagai admin.
          </p>

          {/* kondisional rendering error */}
          {error && (
            <div className="alert alert-danger py-2 px-3" style={{fontSize:13}}>
              <i className="bi bi-exclamation-circle me-2" />
              {error}
            </div>
          )}

          {/* Form dengan semantic HTML */}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label fw-semibold" style={{fontSize:12, color:"#555"}}>
                Email
              </label>
              <input
                id="email"
                type="email"
                className="form-control"
                placeholder="email@sekolah.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label fw-semibold" style={{fontSize:12, color:"#555"}}>
                Password
              </label>
              <div className="input-group">
                <input
                  id="password"
                  type={showPass ? "text" : "password"}
                  className="form-control"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPass(p => !p)}
                >
                  <i className={`bi ${showPass ? "bi-eye-slash" : "bi-eye"}`} />
                </button>
              </div>
            </div>
            <div className="d-flex justify-content-between mb-4" style={{fontSize:12}}>
              <span style={{color:"#185FA5", cursor:"pointer"}} onClick={() => setPage("lupa-password")}>
                Lupa Password?
              </span>
              <span style={{color:"#555", cursor:"pointer"}} onClick={() => setPage("register")}>
                Belum punya Akun?
              </span>
            </div>
            <button type="submit" className="btn btn-lexora w-100 justify-content-center fw-bold">
              MASUK
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
