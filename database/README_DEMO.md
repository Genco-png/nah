# Cara Menjalankan Demo SQL Script

Karena MySQL tidak ada di PATH Windows, gunakan salah satu cara berikut:

## Opsi 1: Via MySQL Workbench (Recommended)
1. Buka MySQL Workbench
2. Connect ke database `peminjaman_alat`
3. File → Open SQL Script
4. Pilih file: `C:\Users\lab3\Documents\UKK\database\demo_overdue_loan.sql`
5. Klik Execute (⚡ icon)

## Opsi 2: Via phpMyAdmin
1. Buka phpMyAdmin di browser
2. Pilih database `peminjaman_alat`
3. Tab "Import"
4. Choose File → pilih `demo_overdue_loan.sql`
5. Klik "Go"

## Opsi 3: Via Command Line (jika MySQL ada di PATH)
```bash
cd C:\Users\lab3\Documents\UKK
mysql -u root -p peminjaman_alat < database\demo_overdue_loan.sql
```

## Verifikasi Demo Data Berhasil
Setelah import, cek di MySQL:
```sql
USE peminjaman_alat;

-- Cek user demo
SELECT * FROM users WHERE username = 'demo_peminjam';

-- Cek loan yang terlambat
SELECT * FROM loans WHERE status = 'approved' 
  AND tanggal_kembali_rencana < CURDATE();

-- Cek pengembalian dengan denda
SELECT * FROM returns WHERE denda > 0;
```

Harus muncul:
- User: `demo_peminjam`
- Loan dengan tanggal kembali 2 hari yang lalu
- Return dengan denda Rp 260,000
