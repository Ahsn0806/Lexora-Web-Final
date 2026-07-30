import React, { useState } from 'react';

export default function ResetPasswordPage({ setPage }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password minimal harus 6 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi password tidak cocok.');
      return;
    }

    const email = localStorage.getItem("reset_email");
    if (!email) {
      setError("Email reset tidak ditemukan. Silakan klik kembali link di email Anda.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Gagal memperbarui password.");
      }

      setSuccess(true);
      localStorage.removeItem("reset_email");
    } catch (err) {
      setError(err.message || "Terjadi kesalahan koneksi server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="card shadow-lg p-4 border-0 rounded-4" style={{ maxWidth: '400px', width: '100%' }}>
        <div className="text-center mb-4">
          <i className="bi bi-key-fill text-warning" style={{ fontSize: '3rem' }}></i>
          <h3 className="mt-2 fw-bold text-dark">Reset Password</h3>
          <p className="text-muted text-sm">Buat kata sandi baru untuk mengamankan akun Anda kembali.</p>
        </div>

        {success ? (
          <div className="alert alert-success text-center border-0 rounded-3 p-3">
            <i className="bi bi-check-circle-fill me-2 fs-5"></i>
            Password Anda berhasil diperbarui! Silakan login kembali dengan password baru Anda.
            <button className="btn btn-warning text-white w-100 mt-4 rounded-3 fw-bold" onClick={() => setPage('login')}>
              Login Sekarang
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger border-0 p-2 text-sm text-center mb-3">{error}</div>}
            
            <div className="mb-3">
              <label className="form-label text-muted fw-semibold">Password Baru</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted"><i className="bi bi-lock"></i></span>
                <input
                  type="password"
                  className="form-control bg-light border-start-0 ps-0"
                  placeholder="Min. 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label text-muted fw-semibold">Konfirmasi Password Baru</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted"><i className="bi bi-lock-fill"></i></span>
                <input
                  type="password"
                  className="form-control bg-light border-start-0 ps-0"
                  placeholder="Ulangi password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-lexora w-100 rounded-3 py-2" disabled={loading}>
              {loading ? "Memproses..." : "Perbarui Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
