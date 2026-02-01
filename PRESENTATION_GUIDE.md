# Panduan Presentasi - Sistem Peminjaman Alat Pendakian

Panduan lengkap untuk demo aplikasi saat presentasi.

## Persiapan Sebelum Presentasi

### 1. Pastikan Semua Service Berjalan

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
Pastikan muncul: `Server running on port 3000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Pastikan muncul: `Local: http://localhost:5173/`

### 2. Verifikasi Database
```bash
mysql -u root -p
USE peminjaman_alat;
SELECT username, role FROM users;
```

Harus ada 3 users:
- `admin` (role: admin)
- `petugas` (role: petugas)
- User peminjam (jika sudah registrasi)

## Skenario Demo

### Skenario 1: Demo sebagai Admin

**Login:**
- Username: `admin`
- Password: `admin123`

**Fitur yang ditampilkan:**

1. **Dashboard Admin**
   - Tampilkan overview statistik
   - Jelaskan menu yang tersedia

2. **Kelola Kategori** (`/categories`)
   - Tambah kategori baru (contoh: "Tenda", "Sleeping Bag")
   - Edit kategori
   - Hapus kategori (jika tidak digunakan)

3. **Kelola Alat** (`/tools`)
   - Tambah alat baru dengan upload gambar
   - Edit informasi alat
   - Tampilkan filter berdasarkan kategori
   - Demonstrasi search

4. **Kelola Peminjaman** (`/loans`)
   - Tampilkan daftar peminjaman pending
   - Approve peminjaman (stok berkurang otomatis)
   - Reject peminjaman dengan alasan
   - Filter berdasarkan status

5. **Validasi Pengembalian** (`/returns`)
   - Tampilkan request pengembalian
   - Validasi pengembalian
   - Tunjukkan perhitungan denda (jika terlambat)
   - Stok kembali otomatis setelah validasi

6. **Kelola Users** (`/users`)
   - Tambah user baru (petugas/peminjam)
   - Tampilkan daftar users dengan role
   - Hapus user (kecuali admin)

### Skenario 2: Demo sebagai Petugas

**Login:**
- Username: `petugas`
- Password: `admin123`

**Fitur yang ditampilkan:**

1. **Dashboard Petugas**
   - Tampilkan overview untuk petugas
   - Jelaskan perbedaan menu dengan admin

2. **Alat** (`/tools`)
   - Browse alat yang tersedia
   - Search dan filter

3. **Kelola Peminjaman** (`/loans`)
   - Approve/reject peminjaman (sama seperti admin)
   - Filter dan view detail

4. **Validasi Pengembalian** (`/returns`)
   - Validasi pengembalian
   - Perhitungan denda

**Catatan:** Petugas TIDAK bisa akses menu Kategori dan Users.

### Skenario 3: Demo sebagai Peminjam

**Registrasi (jika belum ada):**
1. Klik "Daftar" di halaman login
2. Username: `peminjam1`
3. Password: `peminjam123`
4. Role otomatis: peminjam

**Login:**
- Username: `peminjam1`
- Password: `peminjam123`

**Fitur yang ditampilkan:**

1. **Dashboard Peminjam**
   - Overview peminjaman aktif
   - Quick access ke fitur

2. **Browse Alat** (`/tools`)
   - Lihat katalog alat
   - Filter berdasarkan kategori
   - Search alat
   - Klik detail alat

3. **Buat Peminjaman Baru**
   - Pilih alat yang ingin dipinjam
   - Tentukan tanggal pinjam dan kembali
   - Submit peminjaman
   - Status: Pending (menunggu approval)

4. **Peminjaman Saya** (`/my-loans`)
   - View riwayat peminjaman
   - Status: Pending, Approved, Rejected, Returned
   - Tombol "Kembalikan" untuk peminjaman approved
   - Request pengembalian (menunggu validasi petugas)

## Flow Lengkap untuk Demo

### Flow 1: Peminjaman End-to-End

1. **Login sebagai Peminjam** → Buat peminjaman baru
2. **Logout → Login sebagai Petugas** → Approve peminjaman
3. **Logout → Login sebagai Peminjam** → Lihat status approved → Request pengembalian
4. **Logout → Login sebagai Petugas** → Validasi pengembalian

### Flow 2: Manajemen Data

1. **Login sebagai Admin** → Tambah kategori baru
2. **Tambah alat** dengan kategori yang baru dibuat
3. **Tambah user petugas** baru
4. **Logout → Login dengan petugas baru** → Tunjukkan akses menu

## Tips Presentasi

### Highlight Fitur Utama:
- ✅ **Role-Based Access Control** - Setiap role punya akses berbeda
- ✅ **Manajemen Stok Otomatis** - Stok berkurang saat approve, kembali saat validasi
- ✅ **Perhitungan Denda Otomatis** - Jika terlambat mengembalikan
- ✅ **Upload Gambar** - Untuk alat
- ✅ **Filter & Search** - Mudah cari alat
- ✅ **Workflow 2 Langkah** - Peminjaman: request → approve, Pengembalian: request → validasi

### Poin Teknis yang Bisa Dijelaskan:
- **Backend:** Node.js + Express + MySQL
- **Frontend:** React + Vite + Tailwind CSS
- **Security:** JWT Authentication + Bcrypt Password Hashing
- **File Upload:** Multer untuk gambar alat
- **Database:** Relational design dengan foreign keys

## Troubleshooting Saat Demo

### Jika Login Gagal:
```bash
# Cek user di database
mysql -u root -p peminjaman_alat
SELECT * FROM users;

# Reset password admin jika perlu
mysql -u root -p peminjaman_alat < database/fix_admin.sql
```

### Jika Backend Error:
- Cek `.env` sudah benar
- Pastikan MySQL running
- Restart backend: `Ctrl+C` → `npm start`

### Jika Frontend Error:
- Clear browser cache
- Restart frontend: `Ctrl+C` → `npm run dev`
- Cek console browser untuk error detail

## Checklist Sebelum Presentasi

- [ ] Database sudah di-import
- [ ] Backend running di port 3000
- [ ] Frontend running di port 5173
- [ ] Bisa login sebagai admin
- [ ] Bisa login sebagai petugas
- [ ] Ada minimal 1 user peminjam (atau siap untuk registrasi live)
- [ ] Ada beberapa alat di database
- [ ] Ada beberapa kategori
- [ ] Browser sudah dibuka di `http://localhost:5173`
- [ ] Terminal backend dan frontend terlihat (untuk tunjukkan logs)

## Urutan Demo yang Disarankan

1. **Intro** (2 menit)
   - Jelaskan tujuan aplikasi
   - Tunjukkan arsitektur (backend + frontend)

2. **Demo Admin** (5 menit)
   - Login admin
   - Kelola kategori
   - Kelola alat (dengan upload gambar)
   - Kelola users

3. **Demo Peminjam** (3 menit)
   - Login/register peminjam
   - Browse alat
   - Buat peminjaman

4. **Demo Petugas** (4 menit)
   - Login petugas
   - Approve peminjaman
   - Validasi pengembalian
   - Tunjukkan perhitungan denda

5. **Highlight Teknis** (2 menit)
   - Role-based access
   - Stok otomatis
   - Security features

6. **Q&A** (4 menit)

**Total: ~20 menit**

---

**Selamat Presentasi! 🎉**
