-- Script untuk membuat user admin dengan password yang benar
-- Jalankan ini jika database sudah dibuat

USE peminjaman_alat;

-- Hapus user admin lama jika ada
DELETE FROM users WHERE username = 'admin';

-- Insert admin baru dengan password: admin123
-- Hash ini adalah bcrypt hash yang valid untuk 'admin123'
INSERT INTO users (username, password, role) VALUES
('admin', '$2a$10$7vLxx0BgvaI2uIN3zQf6peHM50oPsM6W1xiutiSPqhKBVex2ej79S', 'admin');

-- Verifikasi
SELECT id, username, role, created_at FROM users WHERE username = 'admin';
