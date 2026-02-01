-- ============================================
-- Demo: Overdue Loan with Fine (Denda)
-- ============================================
-- Script ini membuat data demo untuk menunjukkan sistem denda
-- ketika peminjam terlambat mengembalikan alat

USE peminjaman_alat;

-- 1. Buat user peminjam demo (jika belum ada)
INSERT INTO users (username, password, role) VALUES
('demo_peminjam', '$2a$10$7vLxx0BgvaI2uIN3zQf6peHM50oPsM6W1xiutiSPqhKBVex2ej79S', 'peminjam')
ON DUPLICATE KEY UPDATE username=username;

-- Ambil ID user demo
SET @demo_user_id = (SELECT id FROM users WHERE username = 'demo_peminjam');

-- 2. Buat peminjaman yang sudah approved dengan tanggal kembali yang sudah lewat
-- Tanggal pinjam: 5 hari yang lalu
-- Tanggal kembali rencana: 2 hari yang lalu (berarti terlambat 2 hari)
INSERT INTO loans (id_user, tanggal_pinjam, tanggal_kembali_rencana, status, total_harga, keterangan)
VALUES (
    @demo_user_id,
    DATE_SUB(CURDATE(), INTERVAL 5 DAY),  -- 5 hari yang lalu
    DATE_SUB(CURDATE(), INTERVAL 2 DAY),  -- 2 hari yang lalu (TERLAMBAT!)
    'approved',
    200000,
    'Demo peminjaman dengan keterlambatan - untuk testing sistem denda'
);

SET @demo_loan_id = LAST_INSERT_ID();

-- 3. Tambahkan item peminjaman
-- Carrier 60L: Rp 40,000/hari x 2 unit x 3 hari = Rp 240,000
-- Tenda 4 Orang: Rp 50,000/hari x 1 unit x 3 hari = Rp 150,000
-- Total: Rp 390,000

INSERT INTO loan_items (id_loan, id_tool, jumlah, harga_per_hari, subtotal)
VALUES 
    (@demo_loan_id, 3, 2, 40000, 240000),  -- Carrier 60L
    (@demo_loan_id, 1, 1, 50000, 150000);  -- Tenda 4 Orang

-- Update total harga loan
UPDATE loans SET total_harga = 390000 WHERE id = @demo_loan_id;

-- 4. Kurangi stok alat (karena sudah approved)
UPDATE tools SET stok = stok - 2 WHERE id = 3;  -- Carrier 60L
UPDATE tools SET stok = stok - 1 WHERE id = 1;  -- Tenda 4 Orang

-- 5. Buat pengajuan pengembalian dengan tanggal hari ini (terlambat 2 hari)
-- Denda dihitung otomatis oleh sistem:
-- Terlambat 2 hari
-- Carrier: 2 hari x Rp 40,000 x 2 unit = Rp 160,000
-- Tenda: 2 hari x Rp 50,000 x 1 unit = Rp 100,000
-- Total Denda: Rp 260,000

INSERT INTO returns (id_loan, tanggal_kembali_aktual, denda, status, keterangan)
VALUES (
    @demo_loan_id,
    CURDATE(),  -- Hari ini (terlambat 2 hari dari rencana)
    260000,     -- Denda: 2 hari x (40000*2 + 50000*1)
    'pending',
    'Pengembalian terlambat 2 hari - DEMO SISTEM DENDA'
);

-- ============================================
-- Informasi Demo
-- ============================================
SELECT 
    '=== DEMO OVERDUE LOAN CREATED ===' AS info,
    @demo_user_id AS user_id,
    @demo_loan_id AS loan_id;

SELECT 
    'Username: demo_peminjam' AS info,
    'Password: admin123' AS password,
    'Tanggal Pinjam: 5 hari yang lalu' AS tanggal_pinjam,
    'Tanggal Kembali Rencana: 2 hari yang lalu' AS tanggal_rencana,
    'Tanggal Kembali Aktual: Hari ini' AS tanggal_aktual,
    'Keterlambatan: 2 hari' AS keterlambatan,
    'Total Denda: Rp 260,000' AS denda;

-- ============================================
-- Cara Testing:
-- ============================================
-- 1. Login sebagai admin atau petugas
-- 2. Buka halaman "Validasi Pengembalian"
-- 3. Lihat pengajuan pengembalian dari demo_peminjam
-- 4. Perhatikan kolom "Denda" menampilkan Rp 260,000
-- 5. Klik "Validasi" untuk memproses pengembalian
-- 6. Stok alat akan dikembalikan otomatis
-- ============================================
