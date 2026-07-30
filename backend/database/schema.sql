CREATE DATABASE IF NOT EXISTS lexora_db;
USE lexora_db;

-- Drop tables in reverse dependency order
DROP TABLE IF EXISTS fines;
DROP TABLE IF EXISTS reservations;
DROP TABLE IF EXISTS loans;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS publishers;
DROP TABLE IF EXISTS authors;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS announcements;
DROP TABLE IF EXISTS settings;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nim VARCHAR(20) UNIQUE,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','member') DEFAULT 'member',
  prodi VARCHAR(100),
  angkatan INT,
  status ENUM('aktif','nonaktif') DEFAULT 'aktif',
  limit_pinjam INT DEFAULT 5,
  denda_sirkulasi INT DEFAULT 0,
  avatar VARCHAR(10),
  tgl_bergabung DATE DEFAULT (CURRENT_DATE),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) UNIQUE NOT NULL,
  rak VARCHAR(50) DEFAULT 'Rak -'
);

CREATE TABLE authors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  asal VARCHAR(100),
  tgl_lahir DATE,
  bio TEXT
);

CREATE TABLE publishers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  alamat TEXT,
  email VARCHAR(100),
  telp VARCHAR(20)
);

CREATE TABLE books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  pengarang VARCHAR(100),
  penerbit VARCHAR(100),
  kategori VARCHAR(100),
  stok INT DEFAULT 0,
  status ENUM('tersedia','dipinjam','habis') DEFAULT 'tersedia',
  cover VARCHAR(255),
  icon VARCHAR(50),
  isbn VARCHAR(20),
  tahun INT,
  halaman INT,
  rak VARCHAR(10),
  deskripsi TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE loans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nim VARCHAR(20) NOT NULL,
  nama_anggota VARCHAR(100),
  book_id INT NOT NULL,
  judul_buku VARCHAR(255),
  tgl_pinjam DATE NOT NULL,
  tgl_tenggat DATE NOT NULL,
  tgl_kembali DATE,
  denda INT DEFAULT 0,
  status ENUM('aktif','terlambat','kembali') DEFAULT 'aktif',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (nim) REFERENCES users(nim) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
);

CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nim VARCHAR(20) NOT NULL,
  nama_anggota VARCHAR(100),
  book_id INT NOT NULL,
  judul_buku VARCHAR(255),
  tgl_pesan DATE NOT NULL,
  antrean INT DEFAULT 1,
  status ENUM('menunggu','dikonfirmasi','ditolak') DEFAULT 'menunggu',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (nim) REFERENCES users(nim) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
);

CREATE TABLE fines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nim VARCHAR(20) NOT NULL,
  nama_anggota VARCHAR(100),
  judul_buku VARCHAR(255),
  jumlah INT DEFAULT 0,
  status ENUM('belum-bayar','lunas') DEFAULT 'belum-bayar',
  tgl_denda DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (nim) REFERENCES users(nim) ON DELETE CASCADE
);

CREATE TABLE announcements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  judul VARCHAR(255) NOT NULL,
  isi TEXT,
  tgl DATE,
  kategori ENUM('Pengumuman Resmi','Koleksi Baru','Acara') DEFAULT 'Pengumuman Resmi',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE settings (
  id INT PRIMARY KEY DEFAULT 1,
  nama_perpustakaan VARCHAR(255) DEFAULT 'Perpustakaan Universitas Lexora',
  denda_per_hari INT DEFAULT 1000,
  max_hari_pinjam INT DEFAULT 14,
  limit_pinjam_buku INT DEFAULT 5,
  jam_buka VARCHAR(100) DEFAULT '08:00 - 17:00',
  alamat TEXT,
  kontak VARCHAR(100)
);
