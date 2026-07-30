import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';

// Existing original pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardMember from './pages/DashboardMember';
import DashboardAdmin from './pages/DashboardAdmin';
import KatalogPage from './pages/KatalogPage';
import MyBookPage from './pages/MyBookPage';
import PemesananPage from './pages/PemesananPage';
import NotifikasiPage from './pages/NotifikasiPage';
import PengumumanPage from './pages/PengumumanPage';
import KelolaBukuPage from './pages/KelolaBukuPage';
import LaporanPage from './pages/LaporanPage';
import PengaturanPage from './pages/PengaturanPage';
import KelolaAnggotaPage from './pages/KelolaAnggotaPage';
import KelolaPeminjamanPage from './pages/KelolaPeminjamanPage';
import LandingPage from './pages/LandingPage';

// New grouped pages (now separated into individual page files)
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import LogoutConfirmPage from './pages/auth/LogoutConfirmPage';

import ProfilePage from './pages/member/ProfilePage';
import EditProfilePage from './pages/member/EditProfilePage';
import BookDetailPageMember from './pages/member/BookDetailPageMember';
import FilterKategoriPage from './pages/member/FilterKategoriPage';
import FilterPengarangPage from './pages/member/FilterPengarangPage';
import FilterPenerbitPage from './pages/member/FilterPenerbitPage';
import HasilPencarianPage from './pages/member/HasilPencarianPage';
import FormPemesananBuku from './pages/member/FormPemesananBuku';
import KonfirmasiPemesanan from './pages/member/KonfirmasiPemesanan';
import RiwayatPemesanan from './pages/member/RiwayatPemesanan';
import PeminjamanAktif from './pages/member/PeminjamanAktif';
import KoleksiKategoriPage from './pages/member/KoleksiKategoriPage';
import BukuTerbaruPage from './pages/member/BukuTerbaruPage';
import NotifikasiJatuhTempo from './pages/member/NotifikasiJatuhTempo';
import AturanDendaPage from './pages/member/AturanDendaPage';
import TagihanSayaPage from './pages/member/TagihanSayaPage';

import AdminDetailAnggota from './pages/admin/AdminDetailAnggota';
import AdminTambahAnggota from './pages/admin/AdminTambahAnggota';
import AdminEditAnggota from './pages/admin/AdminEditAnggota';
import AdminNonaktifkanAnggota from './pages/admin/AdminNonaktifkanAnggota';
import AdminPengembalian from './pages/admin/AdminPengembalian';
import KonfirmasiPengembalian from './pages/admin/KonfirmasiPengembalian';
import RiwayatPeminjamanSelesai from './pages/admin/RiwayatPeminjamanSelesai';
import AdminKategoriBuku from './pages/admin/AdminKategoriBuku';
import AdminTambahEditKategori from './pages/admin/AdminTambahEditKategori';
import AdminTambahBuku from './pages/admin/AdminTambahBuku';
import AdminEditBuku from './pages/admin/AdminEditBuku';
import AdminHapusBuku from './pages/admin/AdminHapusBuku';
import AdminDetailBuku from './pages/admin/AdminDetailBuku';
import AdminPengarang from './pages/admin/AdminPengarang';
import AdminTambahEditPengarang from './pages/admin/AdminTambahEditPengarang';
import AdminPenerbit from './pages/admin/AdminPenerbit';
import AdminTambahEditPenerbit from './pages/admin/AdminTambahEditPenerbit';
import LaporanPeminjamanPage from './pages/admin/LaporanPeminjamanPage';
import LaporanTerpopulerPage from './pages/admin/LaporanTerpopulerPage';
import LaporanDendaPage from './pages/admin/LaporanDendaPage';
import CetakExportPage from './pages/admin/CetakExportPage';
import AdminTambahPengumuman from './pages/admin/AdminTambahPengumuman';

function App() {
  // useState untuk routing & role
  const [page, setPage]               = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlPage = params.get("page");
    if (urlPage) return urlPage;

    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");
    const isLoggedIn = !!(token && userStr);

    const savedPage = sessionStorage.getItem("current_page");
    if (savedPage) {
      const publicPages = ["landing", "login", "register", "forgot-password", "lupa-password", "reset-password"];
      if (isLoggedIn) {
        // Jika sudah login, tidak boleh ke halaman publik (login/register/landing)
        if (!publicPages.includes(savedPage)) {
          return savedPage;
        }
      } else {
        // Jika tidak login, hanya boleh ke halaman publik
        if (publicPages.includes(savedPage)) {
          return savedPage;
        }
        return "landing";
      }
    }

    if (isLoggedIn) {
      try {
        const user = JSON.parse(userStr);
        return user.role === "admin" ? "dashboard-admin" : "dashboard";
      } catch (e) {
        return "landing";
      }
    }
    return "landing";
  });

  const [role, setRole]               = useState(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        return user.role || "member";
      } catch (e) {
        return "member";
      }
    }
    return "member";
  });
  const [search, setSearch]           = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlPage = params.get("page");
    const emailParam = params.get("email");
    if (urlPage) {
      setPage(urlPage);
      if (emailParam) {
        localStorage.setItem("reset_email", emailParam);
      }
    }
  }, []);

  React.useEffect(() => {
    sessionStorage.setItem("current_page", page);
  }, [page]);

  // States for shared data passing between pages
  const [selectedBookId, setSelectedBookId] = useState(null);
  const [selectedNim, setSelectedNim]       = useState(null);
  const [lastReceipt, setLastReceipt]       = useState(null);
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Halaman tanpa sidebar/topbar
  const noLayout = [
    "landing", "login", "register", "forgot-password", "lupa-password", "reset-password",
    "logout-konfirmasi", "cetak-export"
  ];

  // Render halaman sesuai state (pengganti Router)
  function renderPage() {
    switch(page) {
      // 05. Modul Autentikasi & Public
      case "landing":           return <LandingPage setPage={setPage} />;
      case "login":             return <LoginPage setPage={setPage} setRole={setRole} />;
      case "register":          return <RegisterPage setPage={setPage} />;
      case "forgot-password":   return <ForgotPasswordPage setPage={setPage} />;
      case "lupa-password":     return <ForgotPasswordPage setPage={setPage} />;
      case "reset-password":     return <ResetPasswordPage setPage={setPage} />;
      case "logout-konfirmasi": return <LogoutConfirmPage setPage={setPage} setRole={setRole} />;

      // 02. Modul Dashboard & Profile
      case "dashboard":         return <DashboardMember setPage={setPage} setSelectedBook={setSelectedBookId} />;
      case "dashboard-admin":   return <DashboardAdmin />;
      case "halaman-profil":    return <ProfilePage setPage={setPage} />;
      case "halaman-edit-profil": return <EditProfilePage setPage={setPage} />;

      // 03. Modul Katalog
      case "katalog":           return <KatalogPage setSelectedBook={setSelectedBookId} setPage={setPage} />;
      case "katalog-buku":       return <KatalogPage setSelectedBook={setSelectedBookId} setPage={setPage} />;
      case "detail-buku-member": return <BookDetailPageMember setPage={setPage} selectedBookId={selectedBookId} setSelectedBook={setSelectedBookId} />;
      case "filter-kategori":    return <FilterKategoriPage setPage={setPage} setSelectedBook={setSelectedBookId} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />;
      case "filter-pengarang":   return <FilterPengarangPage setPage={setPage} setSelectedBook={setSelectedBookId} />;
      case "filter-penerbit":    return <FilterPenerbitPage setPage={setPage} setSelectedBook={setSelectedBookId} />;
      case "hasil-pencarian":   return <HasilPencarianPage setPage={setPage} search={search} setSelectedBook={setSelectedBookId} />;

      // 04. Modul Pemesanan / Sirkulasi
      case "form-pemesanan":     return <FormPemesananBuku setPage={setPage} selectedBookId={selectedBookId} setLastReceipt={setLastReceipt} />;
      case "konfirmasi-pemesanan": return <KonfirmasiPemesanan setPage={setPage} lastReceipt={lastReceipt} />;
      case "riwayat-pemesanan":  return <RiwayatPemesanan setPage={setPage} />;
      case "peminjaman-aktif":   return <PeminjamanAktif setPage={setPage} />;
      case "my-book":           return <MyBookPage />;
      case "pemesanan":         return <PemesananPage />;
      case "kelola-peminjaman": return <KelolaPeminjamanPage setPage={setPage} setSelectedReceipt={setSelectedReceipt} />;
      case "admin-pengembalian": return <AdminPengembalian setPage={setPage} setSelectedReceipt={setSelectedReceipt} />;
      case "konfirmasi-pengembalian": return <KonfirmasiPengembalian setPage={setPage} selectedReceipt={selectedReceipt} />;
      case "riwayat-peminjaman-selesai": return <RiwayatPeminjamanSelesai setPage={setPage} />;

      // 01. Modul Manajemen Anggota
      case "kelola-anggota":    return <KelolaAnggotaPage setPage={setPage} setSelectedNim={setSelectedNim} />;
      case "admin-daftar-anggota": return <KelolaAnggotaPage setPage={setPage} setSelectedNim={setSelectedNim} />;
      case "admin-detail-anggota": return <AdminDetailAnggota setPage={setPage} selectedNim={selectedNim} />;
      case "admin-tambah-anggota": return <AdminTambahAnggota setPage={setPage} />;
      case "admin-edit-anggota":   return <AdminEditAnggota setPage={setPage} selectedNim={selectedNim} />;
      case "admin-nonaktifkan-anggota": return <AdminNonaktifkanAnggota setPage={setPage} selectedNim={selectedNim} />;

      // 06. Modul Kategori & Koleksi
      case "admin-kategori-buku": return <AdminKategoriBuku setPage={setPage} />;
      case "admin-tambah-edit-kategori": return <AdminTambahEditKategori setPage={setPage} />;
      case "koleksi-kategori":   return <KoleksiKategoriPage setPage={setPage} setSelectedBook={setSelectedBookId} setSelectedCategory={setSelectedCategory} />;
      case "buku-terbaru":       return <BukuTerbaruPage setPage={setPage} setSelectedBook={setSelectedBookId} />;

      // 07. Modul Manajemen Buku — Admin
      case "kelola-buku":       return <KelolaBukuPage setPage={setPage} setSelectedBook={setSelectedBookId} />;
      case "admin-daftar-buku":  return <KelolaBukuPage setPage={setPage} setSelectedBook={setSelectedBookId} />;
      case "admin-tambah-buku":  return <AdminTambahBuku setPage={setPage} />;
      case "admin-edit-buku":    return <AdminEditBuku setPage={setPage} selectedBookId={selectedBookId} />;
      case "admin-hapus-buku":   return <AdminHapusBuku setPage={setPage} selectedBookId={selectedBookId} />;
      case "admin-detail-buku":  return <AdminDetailBuku setPage={setPage} selectedBookId={selectedBookId} />;
      case "admin-pengarang":    return <AdminPengarang setPage={setPage} />;
      case "admin-tambah-edit-pengarang": return <AdminTambahEditPengarang setPage={setPage} />;
      case "admin-penerbit":     return <AdminPenerbit setPage={setPage} />;
      case "admin-tambah-edit-penerbit": return <AdminTambahEditPenerbit setPage={setPage} />;

      // 08. Modul Laporan
      case "laporan":           return <LaporanPage setPage={setPage} />;
      case "laporan-peminjaman": return <LaporanPeminjamanPage setPage={setPage} />;
      case "laporan-terpopuler": return <LaporanTerpopulerPage setPage={setPage} />;
      case "laporan-denda":      return <LaporanDendaPage setPage={setPage} />;
      case "cetak-export":      return <CetakExportPage setPage={setPage} />;

      // 09. Modul Notifikasi & Informasi
      case "notifikasi":        return <NotifikasiPage />;
      case "pengumuman":        return <PengumumanPage setPage={setPage} role={role} />;
      case "notifikasi-jatuh-tempo": return <NotifikasiJatuhTempo setPage={setPage} />;
      case "tagihan-saya":      return <TagihanSayaPage />;
      case "admin-tambah-pengumuman": return <AdminTambahPengumuman setPage={setPage} />;

      // 10. Modul Pengaturan & Utilitas
      case "pengaturan":        return <PengaturanPage />;
      case "admin-pengaturan-sistem": return <PengaturanPage />;
      case "aturan-denda":      return <AturanDendaPage setPage={setPage} />;

      default:
        // Elegant 404 Not Found Page
        return (
          <main className="container-fluid py-5 text-center">
            <div className="py-5">
              <i className="bi bi-exclamation-triangle-fill text-warning" style={{ fontSize: '4rem' }}></i>
              <h1 className="fw-bold mt-3">404 - Halaman Tidak Ditemukan</h1>
              <p className="text-muted mb-4">Mohon maaf, halaman yang Anda cari tidak tersedia atau sedang dalam pemeliharaan.</p>
              <button className="btn btn-lexora rounded-3" onClick={() => setPage(role === "admin" ? "dashboard-admin" : "dashboard")}>
                Kembali ke Beranda
              </button>
            </div>
          </main>
        );
    }
  }

  // Conditional rendering: halaman tanpa layout
  if (noLayout.includes(page)) return renderPage();

  return (
    <>
      <Sidebar
        page={page} setPage={setPage}
        role={role}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <Topbar
        setSidebarOpen={setSidebarOpen}
      />
      <div className="main-content">
        {renderPage()}
      </div>
    </>
  );
}

export default App;
