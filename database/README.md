# Database Files

Folder ini berisi semua file SQL yang diperlukan untuk setup dan maintenance database aplikasi Peminjaman Alat Pendakian.

## File-file SQL

### 1. `database.sql`
File utama untuk membuat database dari awal. File ini berisi:
- Schema lengkap untuk semua tabel (users, categories, tools, loans, loan_items, returns)
- Seed data untuk kategori dan alat
- Default user admin dan petugas

**Cara Menggunakan:**
```bash
mysql -u root -p < database/database.sql
```

**Default Users:**
- **Admin:** username: `admin`, password: `admin123`
- **Petugas:** username: `petugas`, password: `admin123`

### 2. `fix_admin.sql`
Script untuk memperbaiki password admin jika terjadi masalah login. Script ini akan:
- Menghapus user admin yang ada
- Membuat ulang user admin dengan password yang benar

**Cara Menggunakan:**
```bash
mysql -u root -p peminjaman_alat < database/fix_admin.sql
```

### 3. `update_admin_password.sql`
Script cepat untuk update password admin tanpa menghapus user.

**Cara Menggunakan:**
```bash
mysql -u root -p peminjaman_alat < database/update_admin_password.sql
```

### 4. `add_petugas.sql`
Script untuk menambahkan user petugas demo ke database yang sudah ada (jika belum ada).

**Cara Menggunakan:**
```bash
mysql -u root -p peminjaman_alat < database/add_petugas.sql
```

## Catatan Penting

- Semua password di-hash menggunakan bcrypt dengan salt rounds 10
- Password default untuk demo: `admin123`
- Pastikan MySQL server sudah berjalan sebelum menjalankan script
- Untuk production, ganti semua password default dengan password yang kuat
`peminjaman_alat`
- Password admin sudah di-hash menggunakan bcrypt
