import React, { useState } from 'react';

export default function ForgotPasswordPage({ setPage }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setError('');
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Gagal memproses permintaan.");
      }

      setSubmitted(true);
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
          <i className="bi bi-shield-lock-fill text-primary" style={{ fontSize: '3rem' }}></i>
          <h3 className="mt-2 fw-bold text-dark">Lupa Password?</h3>
          <p className="text-muted text-sm">Masukkan email Anda untuk menerima tautan instruksi pengaturan ulang kata sandi.</p>
        </div>

        {error && (
          <div className="alert alert-danger border-0 p-2 text-sm text-center mb-3">
            <i className="bi bi-exclamation-circle me-2"></i>
            {error}
          </div>
        )}

        {submitted ? (
          <div className="alert alert-success text-center border-0 rounded-3 p-3">
            <i className="bi bi-envelope-check-fill me-2 fs-5"></i>
            Link reset password berhasil dikirim ke <strong>{email}</strong>. Silakan cek inbox Anda.
            <button className="btn btn-primary w-100 mt-4 rounded-3" onClick={() => setPage('login')}>
              Kembali ke Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label text-muted fw-semibold">Email Student / Staff</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted"><i className="bi bi-envelope"></i></span>
                <input
                  type="email"
                  className="form-control bg-light border-start-0 ps-0"
                  placeholder="nim/nip@student.univ.ac.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn btn-lexora w-100 rounded-3 py-2 mb-3" disabled={loading}>
              {loading ? "Mengirim..." : "Kirim Link Reset"}
            </button>
            <div className="text-center">
              <button type="button" className="btn btn-link text-decoration-none text-sm fw-semibold" onClick={() => setPage('login')}>
                <i className="bi bi-arrow-left me-1"></i> Kembali ke Login
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
