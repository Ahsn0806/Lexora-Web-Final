# 📚 Lexora - Library Management System

Lexora adalah aplikasi sistem informasi manajemen perpustakaan modern berbasis web yang membagi fungsionalitas sistem secara dinamis menjadi dua antarmuka pengguna utama: **Dashboard Admin** (untuk pustakawan/pengelola) dan **Dashboard Member** (untuk mahasiswa/anggota).

Aplikasi ini menggunakan pemisahan arsitektur yang bersih antara **Frontend (React + Vite)** dan **Backend (Node.js + Express.js + MySQL)**.

---

## 🛠️ Tech Stack & Arsitektur

### 1. Frontend
* **Core:** React.js (Vite compiler)
* **Styling:** Vanilla CSS, Bootstrap 5 (Responsive Layout), Bootstrap Icons
* **Koneksi API:** Axios (Request HTTP Asinkron)
* **State Management & Auth:** `localStorage` (untuk persistensi data token JWT)

### 2. Backend
* **Runtime:** Node.js
* **Framework:** Express.js
* **Database Driver:** `mysql2/promise` (Connection Pooling)
* **Keamanan & Autentikasi:** JSON Web Token (JWT) & bcryptjs (Hashing Password)
* **Penanganan Validasi:** `express-validator`

### 3. Database
* **RDBMS:** MySQL (Relational Database)

---

## 📂 Struktur Folder Proyek

```text
Lexora_Fiks/
├── backend/                # Server API (Express.js)
│   ├── controllers/        # Logika Pengendali API
│   ├── database/           # Skema & Seed SQL, Koneksi DB
│   ├── middleware/         # Autentikasi Token & Handler Error
│   ├── routes/             # Endpoint API
│   ├── utils/              # Helper utilitas (Email SMTP)
│   ├── .env                # Variabel Lingkungan Backend
│   ├── server.js           # Entry Point Server Backend
│   └── package.json
│
├── src/                    # Aplikasi Client (React.js)
│   ├── components/         # Komponen UI Reusable (Sidebar, Topbar)
│   ├── pages/              # Halaman-halaman View Aplikasi
│   │   ├── admin/          # Panel Manajemen Admin
│   │   ├── auth/           # Formulir Autentikasi (Login, Register, Reset)
│   │   └── member/         # Panel Mahasiswa (Katalog, Pinjam, Notifikasi)
│   ├── App.jsx             # Routing & Render Utama
│   ├── main.jsx            # Entry Point Frontend
│   └── index.css           # Global CSS & Desain UI
│
├── package.json            # Konfigurasi npm Frontend
└── README.md               # Dokumentasi Utama Proyek
```

---

## 🚀 Panduan Instalasi & Konfigurasi

### Langkah 1: Persiapan Database MySQL
1. Pastikan server MySQL Anda (melalui XAMPP/Laragon/MySQL Server) telah aktif.
2. Buka aplikasi manajemen database Anda (seperti **phpMyAdmin** atau DBeaver).
3. Buat database baru bernama **`lexora_db`**:
   ```sql
   CREATE DATABASE lexora_db;
   ```
4. Impor berkas database secara berurutan:
   * Jalankan/impor file **`backend/database/schema.sql`** (untuk membuat tabel).
   * Jalankan/impor file **`backend/database/seed.sql`** (untuk memasukkan data master & akun uji coba).

### Langkah 2: Konfigurasi `.env` Backend
Buka folder **`backend/`** lalu buat berkas baru bernama **`.env`** (atau edit jika sudah ada), dan isi variabel konfigurasi berikut:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=lexora_db
DB_PORT=3306
JWT_SECRET=lexora_secret_key_2026
JWT_EXPIRES_IN=7d
PORT=5000

# SMTP Configuration (Mailtrap / Gmail)
SMTP_HOST=sandbox.smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=user_mailtrap_anda
SMTP_PASS=password_mailtrap_anda
```

### Langkah 3: Menjalankan Server Backend (API)
1. Buka terminal baru di VS Code, masuk ke folder backend:
   ```bash
   cd Lexora_Fiks/backend
   ```
2. Pasang semua dependency module:
   ```bash
   npm install
   ```
3. Jalankan server backend dalam mode developer:
   ```bash
   npm run dev
   ```
   *Server backend akan aktif di **`http://localhost:5000`***

### Langkah 4: Menjalankan Server Frontend (React)
1. Buka tab terminal baru lainnya di VS Code, masuk ke folder root utama:
   ```bash
   cd Lexora_Fiks
   ```
2. Pasang dependency module frontend:
   ```bash
   npm install
   ```
3. Jalankan server frontend:
   ```bash
   npm run dev
   ```
   *Aplikasi web akan aktif di **`http://localhost:5173/`*** (Silakan buka di browser Anda).

---

## 👤 Akun Uji Coba Default (Kredensial)

Gunakan akun di bawah ini untuk menguji fitur-fitur sirkulasi perpustakaan:

### 1. Akun Administrator (Role: `admin`)
* **Email:** `admin@lexora.com`
* **Password:** `password123`

### 2. Akun Mahasiswa/Anggota (Role: `member`)
* **Email:** `risa@student.univ.ac.id` (Sudah memiliki transaksi denda aktif Rp 5.000)
* **Password:** `password123`
* **Email Alternatif:** `farhan@student.univ.ac.id`
* **Password:** `password123`
