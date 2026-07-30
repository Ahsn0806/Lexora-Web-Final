USE lexora_db;

-- Admin user
INSERT INTO users (nim, nama, email, password, role, prodi, angkatan, status, limit_pinjam, denda_sirkulasi, avatar, tgl_bergabung) VALUES
('admin001', 'Administrator', 'admin@lexora.com', '$2a$10$8KzQYMZBqMwPqfFGwQmGkOe3tY9Y1Z9X8K5vN3mJ7hL4pR2wS6uOy', 'admin', 'Admin Perpustakaan', 2020, 'aktif', 99, 0, 'AD', '2020-01-01');

-- Member users (from mockData.js)
INSERT INTO users (nim, nama, email, password, role, prodi, angkatan, status, limit_pinjam, denda_sirkulasi, avatar, tgl_bergabung) VALUES
('220101001', 'Farhan Syah', 'farhan@student.univ.ac.id', '$2a$10$8KzQYMZBqMwPqfFGwQmGkOe3tY9Y1Z9X8K5vN3mJ7hL4pR2wS6uOy', 'member', 'Teknik Informatika', 2022, 'aktif', 5, 0, 'FS', '2023-09-12'),
('220101002', 'Risa Amelia', 'risa@student.univ.ac.id', '$2a$10$8KzQYMZBqMwPqfFGwQmGkOe3tY9Y1Z9X8K5vN3mJ7hL4pR2wS6uOy', 'member', 'Sistem Informasi', 2022, 'aktif', 5, 5000, 'RA', '2023-09-15'),
('220101003', 'Budi Santoso', 'budi@student.univ.ac.id', '$2a$10$8KzQYMZBqMwPqfFGwQmGkOe3tY9Y1Z9X8K5vN3mJ7hL4pR2wS6uOy', 'member', 'Teknik Informatika', 2023, 'aktif', 5, 0, 'BS', '2024-02-01'),
('220101004', 'Amelia Citra', 'amel@student.univ.ac.id', '$2a$10$8KzQYMZBqMwPqfFGwQmGkOe3tY9Y1Z9X8K5vN3mJ7hL4pR2wS6uOy', 'member', 'Ilmu Komunikasi', 2021, 'nonaktif', 0, 15000, 'AC', '2022-09-08'),
('220101005', 'Dodi Hermansyah', 'dodi@student.univ.ac.id', '$2a$10$8KzQYMZBqMwPqfFGwQmGkOe3tY9Y1Z9X8K5vN3mJ7hL4pR2wS6uOy', 'member', 'Sains Data', 2023, 'aktif', 5, 0, 'DH', '2024-02-10');

-- Categories
INSERT INTO categories (nama, rak) VALUES 
('Fiksi', 'Rak A'), 
('Sains', 'Rak C'), 
('Pendidikan', 'Rak B'), 
('Non-Fiksi', 'Rak D'), 
('Komik', 'Rak E'), 
('Sejarah', 'Rak D'), 
('Teknologi', 'Rak C');

-- Authors
INSERT INTO authors (nama, asal, tgl_lahir, bio) VALUES
('Pramoedya A. Toer', 'Indonesia', '1925-02-06', 'Sastrawan legendaris Indonesia penerima Ramon Magsaysay Award.'),
('Halliday & Resnick', 'Amerika Serikat', '1916-01-11', 'Penulis buku fisika legendaris yang karyanya diterjemahkan ke puluhan bahasa.'),
('Kenneth Rosen', 'Amerika Serikat', '1947-03-24', 'Matematikawan dan peneliti legendaris di AT&T Bell Laboratories.'),
('Andrea Hirata', 'Indonesia', '1967-10-24', 'Penulis novel Laskar Pelangi yang melambungkan nama Belitung ke mata dunia.'),
('A. Wicaksono', 'Indonesia', '1988-07-15', 'Praktisi & Dosen Rekayasa Perangkat Lunak senior di Indonesia.'),
('Yuval Noah Harari', 'Israel', '1976-02-24', 'Sejarawan, filsuf, dan penulis buku terlaris internasional Sapiens.');

-- Publishers
INSERT INTO publishers (nama, alamat, email, telp) VALUES
('Lentera Dipantara', 'Jakarta, Indonesia', 'info@lenteradipantara.co.id', '021-489088'),
('Erlangga', 'Jakarta, Indonesia', 'redaksi@erlangga.co.id', '021-871245'),
('Bentang Pustaka', 'Yogyakarta, Indonesia', 'info@bentangpustaka.com', '0274-88988'),
('Informatika', 'Bandung, Indonesia', 'kontak@informatikabandung.com', '022-25032'),
('Gramedia Pustaka Utama', 'Jakarta, Indonesia', 'gpu@gramedia.com', '021-53650');

-- Books (10 books from mockData)
INSERT INTO books (judul, pengarang, penerbit, kategori, stok, status, cover, icon, isbn, tahun, halaman, rak, deskripsi) VALUES
('Bumi Manusia', 'Pramoedya A. Toer', 'Lentera Dipantara', 'Fiksi', 3, 'tersedia', '#e8edf5', 'bi-book', '978-979-973-120-3', 2005, 535, 'A-01', 'Roman Sejarah yang berlatar belakang kebangkitan nasional pada awal abad ke-20.'),
('Fisika Dasar Jilid 1', 'Halliday & Resnick', 'Erlangga', 'Sains', 0, 'dipinjam', '#e8f3ee', 'bi-book', '978-979-015-188-8', 2010, 680, 'B-03', 'Buku pegangan komprehensif mengenai konsep-konsep mekanika dan fisika termal.'),
('Matematika Diskrit', 'Kenneth Rosen', 'McGraw-Hill', 'Pendidikan', 2, 'tersedia', '#f3ede8', 'bi-book', '978-007-338-309-5', 2012, 843, 'B-01', 'Pengantar komprehensif ke matematika diskrit, terstruktur untuk ilmu komputer.'),
('Laskar Pelangi', 'Andrea Hirata', 'Bentang', 'Fiksi', 0, 'habis', '#f0e8f3', 'bi-book', '978-979-122-700-1', 2005, 529, 'A-02', 'Kisah persahabatan sepuluh anak sekolah di desa Belitung yang berjuang melawan kemiskinan.'),
('Pemrograman Web', 'A. Wicaksono', 'Informatika', 'Sains', 4, 'tersedia', '#edf3e8', 'bi-book', '978-602-151-499-3', 2021, 412, 'C-01', 'Panduan praktis membangun aplikasi web interaktif modern menggunakan HTML, CSS, & JS.'),
('Kimia Organik', 'Morrison & Boyd', 'Erlangga', 'Sains', 1, 'tersedia', '#faeeda', 'bi-book', '978-020-505-838-0', 2008, 1200, 'C-02', 'Studi komprehensif mengenai struktur molekul senyawa karbon dan reaksinya.'),
('Sejarah Nusantara', 'M. Yamin', 'Balai Pustaka', 'Non-Fiksi', 2, 'tersedia', '#fbeaf0', 'bi-book', '978-979-407-111-2', 1989, 350, 'D-01', 'Paparan kronologis sejarah kepulauan nusantara dari zaman kerajaan purba.'),
('Aljabar Linear', 'Anton & Rorres', 'Wiley', 'Pendidikan', 0, 'dipinjam', '#e6f1fb', 'bi-book', '978-111-846-442-7', 2014, 580, 'B-02', 'Buku ajar standar perkuliahan aljabar linier dengan penekanan pada aplikasi modern.'),
('Naruto Vol. 1', 'Masashi Kishimoto', 'Shueisha', 'Komik', 3, 'tersedia', '#eeedfe', 'bi-book', '978-408-872-840-7', 1999, 192, 'E-01', 'Awal perjalanan shinobi muda Naruto Uzumaki yang bercita-cita menjadi Hokage.'),
('Sapiens', 'Yuval Noah Harari', 'Gramedia', 'Non-Fiksi', 2, 'tersedia', '#e1f5ee', 'bi-book', '978-602-441-020-9', 2017, 520, 'D-02', 'Riwayat singkat umat manusia dari zaman purba hingga revolusi bioteknologi.');

-- Loans
INSERT INTO loans (id, nim, nama_anggota, book_id, judul_buku, tgl_pinjam, tgl_tenggat, tgl_kembali, denda, status) VALUES
(101, '220101001', 'Farhan Syah', 1, 'Bumi Manusia', '2026-05-10', '2026-05-24', NULL, 0, 'aktif'),
(102, '220101002', 'Risa Amelia', 2, 'Fisika Dasar Jilid 1', '2026-05-02', '2026-05-16', NULL, 5000, 'terlambat'),
(103, '220101003', 'Budi Santoso', 3, 'Matematika Diskrit', '2026-04-20', '2026-05-04', '2026-05-03', 0, 'kembali'),
(104, '220101001', 'Farhan Syah', 5, 'Pemrograman Web', '2026-05-20', '2026-06-03', NULL, 0, 'aktif');

-- Reservations
INSERT INTO reservations (id, nim, nama_anggota, book_id, judul_buku, tgl_pesan, antrean, status) VALUES
(201, '220101002', 'Risa Amelia', 4, 'Laskar Pelangi', '2026-05-22', 1, 'menunggu'),
(202, '220101005', 'Dodi Hermansyah', 2, 'Fisika Dasar Jilid 1', '2026-05-23', 2, 'dikonfirmasi');

-- Fines
INSERT INTO fines (id, nim, nama_anggota, judul_buku, jumlah, status, tgl_denda) VALUES
(301, '220101002', 'Risa Amelia', 'Fisika Dasar Jilid 1', 5000, 'belum-bayar', '2026-05-17'),
(302, '220101004', 'Amelia Citra', 'Aljabar Linear', 15000, 'belum-bayar', '2026-05-05'),
(303, '220101001', 'Farhan Syah', 'Sejarah Nusantara', 2000, 'lunas', '2026-04-12');

-- Announcements
INSERT INTO announcements (judul, isi, tgl, kategori) VALUES
('Libur Hari Raya Waisak 2026', 'Diberitahukan kepada seluruh anggota perpustakaan Lexora, bahwa pelayanan operasional perpustakaan akan diliburkan sementara pada tanggal 27-28 Mei 2026.', '2026-05-24', 'Pengumuman Resmi'),
('Pengadaan Buku Referensi Teknik & Komputer', 'Perpustakaan baru saja mendatangkan 150+ buku referensi sains komputer dan pemrograman terbaru di Rak C.', '2026-05-18', 'Koleksi Baru'),
('Sosialisasi Program Literasi Kampus Sem. II', 'Yuk ikuti webinar bedah buku Sapiens bersama narasumber dosen sejarah pada hari Jumat ini pukul 14:00 WIB via Zoom.', '2026-05-12', 'Acara');

-- Settings (single row)
INSERT INTO settings (id, nama_perpustakaan, denda_per_hari, max_hari_pinjam, limit_pinjam_buku, jam_buka, alamat, kontak) VALUES
(1, 'Perpustakaan Universitas Lexora', 1000, 14, 5, '08:00 - 17:00', 'Jl. Pendidikan Raya No. 45, Gedung Rektorat Lt. 2', 'info@lexora.univ.ac.id | 021-98765432');
