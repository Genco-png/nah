# Sistem Peminjaman Alat Pendakian

Aplikasi full-stack untuk manajemen peminjaman alat pendakian dengan backend Node.js/Express dan frontend React/Vite.

## Struktur Proyek

```
UKK/
├── database/            # File SQL untuk setup database
│   ├── database.sql     # Schema lengkap + seed data
│   ├── fix_admin.sql    # Script perbaikan admin
│   ├── update_admin_password.sql
│   └── add_petugas.sql  # Script tambah user petugas
├── backend/             # API Server (Node.js + Express)
│   ├── config/          # Konfigurasi database & multer
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & role middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── uploads/         # Folder upload gambar alat
│   └── server.js        # Entry point
└── frontend/            # React App (Vite + Tailwind)
    ├── src/
    │   ├── api/         # Axios configuration
    │   ├── components/  # Reusable components
    │   ├── context/     # Auth context
    │   └── pages/       # Page components
    └── ...

```

## Demo Users untuk Presentasi

Aplikasi sudah dilengkapi dengan 3 demo users untuk presentasi:

| Role | Username | Password | Akses Menu |
|------|----------|----------|------------|
| **Admin** | `admin` | `admin123` | Dashboard, Alat, Kelola Peminjaman, Pengembalian, Kategori, Users |
| **Petugas** | `petugas` | `admin123` | Dashboard, Alat, Kelola Peminjaman, Pengembalian |
| **Peminjam** | Daftar sendiri | - | Dashboard, Alat, Peminjaman Saya |

## Quick Start

### 1. Setup Database
```bash
# Import database
mysql -u root -p < database/database.sql

# Atau jika database sudah ada, tambahkan user petugas
mysql -u root -p peminjaman_alat < database/add_petugas.sql
```

### 2. Setup Backend
```bash
cd backend
npm install

# Copy dan edit .env
copy .env.example .env
# Edit .env sesuai konfigurasi MySQL Anda

# Jalankan server
npm start
```

Server akan berjalan di `http://localhost:3000`

### 3. Setup Frontend
```bash
cd frontend
npm install

# Jalankan development server
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

## Fitur Lengkap

### 🔐 Autentikasi & Otorisasi
- JWT-based authentication
- Role-based access control (Admin, Petugas, Peminjam)
- Bcrypt password hashing
- Protected routes

### 👥 Manajemen Users (Admin Only)
- CRUD users
- Assign roles
- View user list dengan filter role

### 📦 Manajemen Kategori (Admin Only)
- Tambah, edit, hapus kategori
- View daftar kategori

### 🎒 Manajemen Alat
- CRUD alat dengan upload gambar
- Filter berdasarkan kategori
- Search alat
- Manajemen stok otomatis

### 📋 Manajemen Peminjaman
**Untuk Peminjam:**
- Browse alat yang tersedia
- Buat peminjaman baru
- View riwayat peminjaman
- Request pengembalian

**Untuk Admin/Petugas:**
- View semua peminjaman
- Approve/reject peminjaman
- Filter berdasarkan status
- Stok berkurang otomatis saat approve

### ✅ Manajemen Pengembalian (Admin/Petugas)
- Validasi pengembalian
- Perhitungan denda otomatis (jika terlambat)
- Restorasi stok otomatis
- Filter berdasarkan status

### 📊 Dashboard
- Overview berbeda untuk setiap role
- Statistik peminjaman
- Quick actions

## Teknologi Stack

### Backend
- Node.js + Express
- MySQL2 (promise-based)
- JWT untuk autentikasi
- Bcrypt.js untuk password hashing
- Multer untuk upload file
- XLSX untuk export Excel

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router v6
- Axios
- Lucide React (icons)

## Dokumentasi Lengkap

- [Backend README](backend/README.md) - API endpoints dan konfigurasi
- [Frontend README](frontend/README.md) - Struktur komponen dan routing
- [Database README](database/README.md) - Schema dan SQL scripts
- [TROUBLESHOOTING](TROUBLESHOOTING.md) - Panduan troubleshooting

## Catatan Penting

- Pastikan MySQL server sudah berjalan
- Port default: Backend (3000), Frontend (5173)
- Untuk production, ganti semua password default
- Upload gambar disimpan di `backend/uploads/`
- ✅ Browse & Search Alat
- ✅ Peminjaman Management
- ✅ Pengembalian Workflow
- ✅ Responsive Design


Lihat README di masing-masing folder untuk dokumentasi lengkap:
- [Backend README](backend/README.md)
- [Frontend README](frontend/README.md)

## 🎯 Workflow Utama

### Peminjaman
1. Peminjam browse alat
2. Create peminjaman (status: pending)
3. Admin/Petugas approve (stok berkurang)
4. Status: approved

### Pengembalian
1. Peminjam klik tombol "Kembalikan" di riwayat
2. Input tanggal kembali aktual
3. Sistem hitung denda otomatis
4. Petugas validasi pengembalian
5. Stok dikembalikan, status: returned

## 📄 License

MIT
