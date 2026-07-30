import React from 'react';

function LandingPage({ setPage }) {
  return (
    <div className="landing-wrap" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      
      {/* 1. Header / Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm px-4 py-2" style={{ zIndex: 100 }}>
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img 
              src="/logo.png" 
              alt="Lexora Logo" 
              style={{ 
                height: '35px', 
                filter: 'brightness(0) saturate(100%) invert(11%) sepia(18%) saturate(1512%) hue-rotate(185deg) brightness(97%) contrast(92%)' 
              }} 
            />
          </div>
          <div className="d-flex gap-2">
            <button 
              className="btn text-white fw-bold px-4 py-2 rounded-3" 
              style={{ background: "#185FA5", border: "none", fontSize: "14px", transition: "background 0.2s" }}
              onClick={() => setPage("login")}
            >
              Login
            </button>
            <button 
              className="btn fw-bold px-3 py-2 rounded-3" 
              style={{ border: "2px solid #185FA5", color: "#185FA5", background: "transparent", fontSize: "14px" }}
              onClick={() => setPage("register")}
            >
              Daftar Sekarang
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <header className="landing-hero" style={{
        backgroundImage: "linear-gradient(rgba(30, 38, 56, 0.82), rgba(30, 38, 56, 0.82)), url('/bookshelf.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "80px 40px 120px 40px",
        color: "#fff",
        textAlign: "left"
      }}>
        <div className="container" style={{ maxWidth: '1080px', margin: '0 auto' }}>
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="badge px-3 py-2 mb-3 rounded-pill" style={{ background: "rgba(255, 255, 255, 0.15)", fontSize: "12px", border: "1px solid rgba(255,255,255,0.3)" }}>
                We are Lexora Library ~
              </span>
              <h1 style={{ fontSize: "44px", fontWeight: "800", lineHeight: "1.2", marginBottom: "16px" }}>
                Temukan Dunia Baru Melalui Lembaran Buku.
              </h1>
              <p style={{ color: "#cbd5e1", fontSize: "16px", lineHeight: "1.6", marginBottom: "28px", maxWidth: "560px" }}>
                Kami menghadirkan akses ribuan koleksi buku digital, novel, referensi sains, dan jurnal ilmiah secara instan di ujung jari Anda. Mudahkan aktivitas literasi sekolah Anda secara modern.
              </p>
              <button 
                className="btn text-white fw-bold px-4 py-2.5 rounded-pill d-inline-flex align-items-center gap-2" 
                style={{ background: "#185FA5", border: "none", fontSize: "15px", boxShadow: "0 4px 12px rgba(24, 95, 165, 0.3)" }}
                onClick={() => setPage("login")}
              >
                Mulai Sekarang <i className="bi bi-arrow-right"></i>
              </button>
            </div>
            <div className="col-lg-5 d-none d-lg-block">
              {/* Kolom kanan dibiarkan kosong agar gambar latar belakang rak buku terlihat jelas */}
            </div>
          </div>
        </div>
      </header>

      {/* 3. Fitur Unggulan Cards (Overlapping Hero) */}
      <main style={{ padding: "0 20px 100px 20px", maxWidth: 1080, margin: "0 auto", width: "100%", flex: 1 }}>
        <div className="row g-3" style={{ marginTop: "-60px", position: "relative", zIndex: 10 }}>
          {[
            { icon: "bi-search", title: "Katalog Online", desc: "Cari dan temukan buku favoritmu dari ribuan koleksi perpustakaan." },
            { icon: "bi-bag-check", title: "Pesan Buku Online", desc: "Reservasi buku dari mana saja tanpa perlu antri di perpustakaan." },
            { icon: "bi-clock-history", title: "Riwayat Peminjaman", desc: "Pantau histori dan status peminjaman bukumu secara real-time." },
            { icon: "bi-bell", title: "Notifikasi Jatuh Tempo", desc: "Dapatkan pengingat otomatis sebelum batas pengembalian tiba." },
            { icon: "bi-wallet2", title: "Kelola Tagihan Denda", desc: "Pantau sanksi denda keterlambatan buku dan lakukan pelunasan tunai." },
          ].map((f, i) => (
            <div className="col-12 col-md" key={i}>
              <div className="card border-0 landing-card text-center h-100">
                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', background: '#f1f5f9', color: '#185FA5', fontSize: '18px', marginBottom: '14px', margin: '0 auto 14px auto' }}>
                  <i className={`bi ${f.icon}`} />
                </div>
                <h6 className="fw-bold text-dark mb-2" style={{ fontSize: "14px" }}>{f.title}</h6>
                <p className="text-muted mb-0" style={{ fontSize: "11px", lineHeight: "1.5" }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Statistik Row */}
        <div className="row g-3 text-center mt-5" style={{ marginBottom: "50px" }}>
          {[
            { val: "248+", lbl: "Koleksi Buku" },
            { val: "312+", lbl: "Anggota Aktif" },
            { val: "1.2k+", lbl: "Total Peminjaman" },
            { val: "24/7", lbl: "Akses Online" },
          ].map((s, i) => (
            <div className="col-6 col-md-3" key={i}>
              <div className="card border-0 landing-stat-card p-4">
                <div className="fw-extrabold" style={{ fontSize: "28px", fontWeight: "800", color: "#185FA5" }}>{s.val}</div>
                <div className="text-muted" style={{ fontSize: "12px", marginTop: "2px" }}>{s.lbl}</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 4. Footer */}
      <footer style={{
        backgroundImage: "linear-gradient(rgba(30, 38, 56, 0.92), rgba(30, 38, 56, 0.92)), url('/bookshelf.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "bottom",
        padding: "36px 24px",
        textAlign: "center"
      }}>
        <p style={{ color: "#8892b0", fontSize: 13, margin: 0 }}>
          © 2026 Lexora — Aplikasi Perpustakaan Online
        </p>
      </footer>
    </div>
  );
}

export default LandingPage;
