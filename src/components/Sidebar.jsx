import React, { useState, useEffect } from 'react';

function Sidebar({ page, setPage, role, sidebarOpen, setSidebarOpen }) {
  // Mengelola menu yang diperluas
  const [expandedMenus, setExpandedMenus] = useState({
    sirkulasiAdmin: false,
    bukuAdmin: false,
    anggotaAdmin: false,
    laporanAdmin: false,
    eksplorasiMember: false,
    sirkulasiMember: false,
    profilMember: false,
    dendaMember: false
  });

  const toggleExpand = (menuKey) => {
    const isAlreadyExpanded = expandedMenus[menuKey];
    
    // Mengatur ulang semua menu ke posisi tertutup
    const newState = {
      sirkulasiAdmin: false,
      bukuAdmin: false,
      anggotaAdmin: false,
      laporanAdmin: false,
      eksplorasiMember: false,
      sirkulasiMember: false,
      profilMember: false,
      dendaMember: false
    };
    
    if (!isAlreadyExpanded) {
      newState[menuKey] = true;
      
      // Membuka menu pertama dri sub-menu ketika dipilih
      const firstChildMap = {
        sirkulasiAdmin: "kelola-peminjaman",
        bukuAdmin: "kelola-buku",
        anggotaAdmin: "kelola-anggota",
        laporanAdmin: "laporan-peminjaman",
        eksplorasiMember: "katalog",
        sirkulasiMember: "peminjaman-aktif",
        profilMember: "halaman-profil",
        dendaMember: "tagihan-saya"
      };
      
      const targetPage = firstChildMap[menuKey];
      if (targetPage) {
        setPage(targetPage);
      }
    }
    
    setExpandedMenus(newState);
  };

  // Dropdown tetap terbuka ketika memilih sub-menu
  useEffect(() => {
    const sirkulasiAdminPages = ["kelola-peminjaman", "admin-pengembalian", "riwayat-peminjaman-selesai"];
    const bukuAdminPages = ["kelola-buku", "admin-tambah-buku", "admin-kategori-buku", "admin-pengarang", "admin-penerbit"];
    const anggotaAdminPages = ["kelola-anggota", "admin-tambah-anggota", "admin-detail-anggota", "admin-edit-anggota", "admin-nonaktifkan-anggota"];
    const laporanAdminPages = ["laporan-peminjaman", "laporan-terpopuler", "laporan-denda", "cetak-export"];
    
    const eksplorasiMemberPages = ["katalog", "buku-terbaru", "koleksi-kategori", "filter-pengarang", "filter-penerbit", "detail-buku-member", "filter-kategori"];
    const sirkulasiMemberPages = ["peminjaman-aktif", "riwayat-pemesanan"];
    const profilMemberPages = ["halaman-profil", "halaman-edit-profil"];
    const dendaMemberPages = ["tagihan-saya", "aturan-denda"];

    if (sirkulasiAdminPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, sirkulasiAdmin: true }));
    } else if (bukuAdminPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, bukuAdmin: true }));
    } else if (anggotaAdminPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, anggotaAdmin: true }));
    } else if (laporanAdminPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, laporanAdmin: true }));
    } else if (eksplorasiMemberPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, eksplorasiMember: true }));
    } else if (sirkulasiMemberPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, sirkulasiMember: true }));
    } else if (profilMemberPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, profilMember: true }));
    } else if (dendaMemberPages.includes(page)) {
      setExpandedMenus(prev => ({ ...prev, dendaMember: true }));
    }
  }, [page]);

  const navigateTo = (pageKey) => {
    setPage(pageKey);
    setSidebarOpen(false);

    // List sub-menu dari menu utama
    const dropdownPages = [
      // Sirkulasi Admin
      "kelola-peminjaman", "admin-pengembalian", "riwayat-peminjaman-selesai",
      // Buku Admin
      "kelola-buku", "admin-tambah-buku", "admin-kategori-buku", "admin-pengarang", "admin-penerbit",
      // Anggota Admin
      "kelola-anggota", "admin-tambah-anggota", "admin-detail-anggota", "admin-edit-anggota", "admin-nonaktifkan-anggota",
      // Laporan Admin
      "laporan-peminjaman", "laporan-terpopuler", "laporan-denda", "cetak-export",
      // Eksplorasi Member
      "katalog", "buku-terbaru", "koleksi-kategori", "filter-pengarang", "filter-penerbit", "detail-buku-member", "filter-kategori",
      // Sirkulasi Member
      "peminjaman-aktif", "riwayat-pemesanan",
      // Profil Member
      "halaman-profil", "halaman-edit-profil",
      // Denda Member
      "tagihan-saya", "aturan-denda"
    ];

    // tutup dropdown jika memilih menu yang bukan dropdown
    if (!dropdownPages.includes(pageKey)) {
      setExpandedMenus({
        sirkulasiAdmin: false,
        bukuAdmin: false,
        anggotaAdmin: false,
        laporanAdmin: false,
        eksplorasiMember: false,
        sirkulasiMember: false,
        profilMember: false,
        dendaMember: false
      });
    }
  };

  return (
    <>
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo" style={{ padding: '20px 16px', borderBottom: '1px solid var(--navy-border)' }}>
          <img 
            src="/logo.png" 
            alt="Lexora Logo" 
            style={{ maxWidth: '140px', width: '100%', height: 'auto', display: 'block', margin: '0 auto' }} 
          />
          {role === "admin" && (
            <small style={{ display: 'block', textAlign: 'center', marginTop: '6px', color: '#8892b0', fontSize: '11px' }}>
              Admin Panel
            </small>
          )}
        </div>

        {/* Menu */}
        <nav className="sidebar-menu px-2">
          {role === "admin" ? (
            // ==================== ADMIN NAVIGATION ====================
            <>
              {/* Dashboard */}
              <div className="nav-item">
                <button className={`nav-link-custom ${page === "dashboard-admin" ? "active" : ""}`} onClick={() => navigateTo("dashboard-admin")}>
                  <i className="bi bi-speedometer2" /> Dashboard
                </button>
              </div>

              {/* Sirkulasi Buku Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.sirkulasiAdmin ? 'active' : ''}`} onClick={() => toggleExpand("sirkulasiAdmin")}>
                  <span><i className="bi bi-arrow-left-right" /> Sirkulasi Buku</span>
                  <i className={`bi bi-chevron-${expandedMenus.sirkulasiAdmin ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.sirkulasiAdmin && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "kelola-peminjaman" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("kelola-peminjaman")}>
                      <i className="bi bi-dot me-1"></i> Sirkulasi Aktif
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "admin-pengembalian" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("admin-pengembalian")}>
                      <i className="bi bi-dot me-1"></i> Form Pengembalian
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "riwayat-peminjaman-selesai" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("riwayat-peminjaman-selesai")}>
                      <i className="bi bi-dot me-1"></i> Riwayat Sirkulasi
                    </button>
                  </div>
                )}
              </div>

              {/* Manajemen Buku Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.bukuAdmin ? 'active' : ''}`} onClick={() => toggleExpand("bukuAdmin")}>
                  <span><i className="bi bi-journal-bookmark" /> Manajemen Buku</span>
                  <i className={`bi bi-chevron-${expandedMenus.bukuAdmin ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.bukuAdmin && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "kelola-buku" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("kelola-buku")}>
                      <i className="bi bi-dot me-1"></i> Daftar Buku
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "admin-tambah-buku" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("admin-tambah-buku")}>
                      <i className="bi bi-dot me-1"></i> Tambah Buku Baru
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "admin-kategori-buku" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("admin-kategori-buku")}>
                      <i className="bi bi-dot me-1"></i> Kelola Kategori
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "admin-pengarang" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("admin-pengarang")}>
                      <i className="bi bi-dot me-1"></i> Kelola Pengarang
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "admin-penerbit" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("admin-penerbit")}>
                      <i className="bi bi-dot me-1"></i> Kelola Penerbit
                    </button>
                  </div>
                )}
              </div>

              {/* Manajemen Anggota Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.anggotaAdmin ? 'active' : ''}`} onClick={() => toggleExpand("anggotaAdmin")}>
                  <span><i className="bi bi-people" /> Manajemen Anggota</span>
                  <i className={`bi bi-chevron-${expandedMenus.anggotaAdmin ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.anggotaAdmin && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "kelola-anggota" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("kelola-anggota")}>
                      <i className="bi bi-dot me-1"></i> Daftar Anggota
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "admin-tambah-anggota" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("admin-tambah-anggota")}>
                      <i className="bi bi-dot me-1"></i> Tambah Anggota
                    </button>
                  </div>
                )}
              </div>

              {/* Laporan & Finansial Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.laporanAdmin ? 'active' : ''}`} onClick={() => toggleExpand("laporanAdmin")}>
                  <span><i className="bi bi-bar-chart-line" /> Laporan & Denda</span>
                  <i className={`bi bi-chevron-${expandedMenus.laporanAdmin ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.laporanAdmin && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "laporan-peminjaman" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("laporan-peminjaman")}>
                      <i className="bi bi-dot me-1"></i> Sirkulasi Periode
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "laporan-terpopuler" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("laporan-terpopuler")}>
                      <i className="bi bi-dot me-1"></i> Buku Terpopuler
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "laporan-denda" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("laporan-denda")}>
                      <i className="bi bi-dot me-1"></i> Laporan Denda
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "cetak-export" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("cetak-export")}>
                      <i className="bi bi-dot me-1"></i> Preview Cetak
                    </button>
                  </div>
                )}
              </div>

              {/* Pengumuman */}
              <div className="nav-item">
                <button className={`nav-link-custom ${page === "pengumuman" ? "active" : ""}`} onClick={() => navigateTo("pengumuman")}>
                  <i className="bi bi-megaphone" /> Berita Perpustakaan
                </button>
              </div>

              {/* Pengaturan Sistem */}
              <div className="nav-item">
                <button className={`nav-link-custom ${page === "pengaturan" ? "active" : ""}`} onClick={() => navigateTo("pengaturan")}>
                  <i className="bi bi-gear" /> Pengaturan Sistem
                </button>
              </div>
            </>
          ) : (
            // ==================== MEMBER NAVIGATION ====================
            <>
              {/* Dashboard */}
              <div className="nav-item">
                <button className={`nav-link-custom ${page === "dashboard" ? "active" : ""}`} onClick={() => navigateTo("dashboard")}>
                  <i className="bi bi-house" /> Dashboard
                </button>
              </div>

              {/* Eksplorasi Buku Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.eksplorasiMember ? 'active' : ''}`} onClick={() => toggleExpand("eksplorasiMember")}>
                  <span><i className="bi bi-grid" /> Eksplorasi Buku</span>
                  <i className={`bi bi-chevron-${expandedMenus.eksplorasiMember ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.eksplorasiMember && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "katalog" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("katalog")}>
                      <i className="bi bi-dot me-1"></i> Explore Katalog
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "buku-terbaru" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("buku-terbaru")}>
                      <i className="bi bi-dot me-1"></i> Buku Terbaru
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "koleksi-kategori" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("koleksi-kategori")}>
                      <i className="bi bi-dot me-1"></i> Kategori Rak
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "filter-pengarang" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("filter-pengarang")}>
                      <i className="bi bi-dot me-1"></i> Cari Pengarang
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "filter-penerbit" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("filter-penerbit")}>
                      <i className="bi bi-dot me-1"></i> Cari Penerbit
                    </button>
                  </div>
                )}
              </div>

              {/* Sirkulasi Saya Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.sirkulasiMember ? 'active' : ''}`} onClick={() => toggleExpand("sirkulasiMember")}>
                  <span><i className="bi bi-bookmark" /> Sirkulasi Saya</span>
                  <i className={`bi bi-chevron-${expandedMenus.sirkulasiMember ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.sirkulasiMember && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "peminjaman-aktif" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("peminjaman-aktif")}>
                      <i className="bi bi-dot me-1"></i> Peminjaman Aktif
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "riwayat-pemesanan" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("riwayat-pemesanan")}>
                      <i className="bi bi-dot me-1"></i> Antrean Reservasi
                    </button>
                  </div>
                )}
              </div>

              {/* Denda Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.dendaMember ? 'active' : ''}`} onClick={() => toggleExpand("dendaMember")}>
                  <span><i className="bi bi-currency-dollar" /> Denda</span>
                  <i className={`bi bi-chevron-${expandedMenus.dendaMember ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.dendaMember && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "tagihan-saya" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("tagihan-saya")}>
                      <i className="bi bi-dot me-1"></i> Tagihan Saya
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "aturan-denda" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("aturan-denda")}>
                      <i className="bi bi-dot me-1"></i> Aturan Denda
                    </button>
                  </div>
                )}
              </div>

              {/* Profil Saya Parent */}
              <div className="nav-item">
                <button className={`nav-link-custom d-flex justify-content-between align-items-center ${expandedMenus.profilMember ? 'active' : ''}`} onClick={() => toggleExpand("profilMember")}>
                  <span><i className="bi bi-person" /> Profil Saya</span>
                  <i className={`bi bi-chevron-${expandedMenus.profilMember ? 'up' : 'down'} text-xs`} style={{ fontSize: '10px' }} />
                </button>
                {expandedMenus.profilMember && (
                  <div className="ps-4 d-flex flex-column gap-1 bg-light-subtle rounded-2 p-1 mt-1">
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "halaman-profil" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("halaman-profil")}>
                      <i className="bi bi-dot me-1"></i> Lihat Profil
                    </button>
                    <button className={`btn btn-sm btn-link text-start text-decoration-none text-muted ${page === "halaman-edit-profil" ? "fw-bold text-primary" : ""}`} onClick={() => navigateTo("halaman-edit-profil")}>
                      <i className="bi bi-dot me-1"></i> Edit Profil
                    </button>
                  </div>
                )}
              </div>

              {/* Notifikasi */}
              <div className="nav-item">
                <button className={`nav-link-custom ${page === "notifikasi-jatuh-tempo" ? "active" : ""}`} onClick={() => navigateTo("notifikasi-jatuh-tempo")}>
                  <i className="bi bi-bell" /> Notifikasi
                </button>
              </div>

              {/* Pengumuman */}
              <div className="nav-item">
                <button className={`nav-link-custom ${page === "pengumuman" ? "active" : ""}`} onClick={() => navigateTo("pengumuman")}>
                  <i className="bi bi-megaphone" /> Pengumuman
                </button>
              </div>
            </>
          )}
        </nav>

        {/* Bottom */}
        <div className="sidebar-bottom">
          <button
            className="nav-link-custom text-danger fw-semibold"
            onClick={() => navigateTo("logout-konfirmasi")}
          >
            <i className="bi bi-box-arrow-left" />
            Keluar Sesi
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
