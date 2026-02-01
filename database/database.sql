-- ============================================
-- Database Schema: Peminjaman Alat Pendakian
-- ============================================

CREATE DATABASE IF NOT EXISTS peminjaman_alat;
USE peminjaman_alat;

-- ============================================
-- Table: users
-- ============================================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'petugas', 'peminjam') DEFAULT 'peminjam',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- Table: categories
-- ============================================
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_kategori VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- Table: tools (Alat Pendakian)
-- ============================================
CREATE TABLE tools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_alat VARCHAR(100) NOT NULL,
  id_kategori INT NOT NULL,
  stok INT NOT NULL DEFAULT 0,
  harga_sewa_per_hari DECIMAL(10, 2) NOT NULL,
  gambar VARCHAR(255),
  deskripsi TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_kategori) REFERENCES categories(id) ON DELETE CASCADE
);

-- ============================================
-- Table: loans (Peminjaman)
-- ============================================
CREATE TABLE loans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_user INT NOT NULL,
  tanggal_pinjam DATE NOT NULL,
  tanggal_kembali_rencana DATE NOT NULL,
  status ENUM('pending', 'approved', 'rejected', 'returned') DEFAULT 'pending',
  total_harga DECIMAL(10, 2) NOT NULL DEFAULT 0,
  keterangan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_user) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- Table: loan_items (Detail Item Peminjaman)
-- ============================================
CREATE TABLE loan_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_loan INT NOT NULL,
  id_tool INT NOT NULL,
  jumlah INT NOT NULL,
  harga_per_hari DECIMAL(10, 2) NOT NULL,
  subtotal DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (id_loan) REFERENCES loans(id) ON DELETE CASCADE,
  FOREIGN KEY (id_tool) REFERENCES tools(id) ON DELETE CASCADE
);

-- ============================================
-- Table: returns (Pengembalian)
-- ============================================
CREATE TABLE returns (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_loan INT NOT NULL UNIQUE,
  tanggal_kembali_aktual DATE NOT NULL,
  denda DECIMAL(10, 2) DEFAULT 0,
  status ENUM('pending', 'validated') DEFAULT 'pending',
  keterangan TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  validated_at TIMESTAMP NULL,
  FOREIGN KEY (id_loan) REFERENCES loans(id) ON DELETE CASCADE
);

-- ============================================
-- Seed Data: Default Admin User
-- Password: admin123 (hashed dengan bcrypt)
-- ============================================
INSERT INTO users (username, password, role) VALUES
('admin', '$2a$10$7vLxx0BgvaI2uIN3zQf6peHM50oPsM6W1xiutiSPqhKBVex2ej79S', 'admin'),
('petugas', '$2a$10$7vLxx0BgvaI2uIN3zQf6peHM50oPsM6W1xiutiSPqhKBVex2ej79S', 'petugas');

-- ============================================
-- Seed Data: Sample Categories
-- ============================================
INSERT INTO categories (nama_kategori) VALUES
('Tenda'),
('Carrier'),
('Sepatu Gunung'),
('Sleeping Bag'),
('Kompor Portable'),
('Peralatan Masak'),
('Headlamp'),
('Trekking Pole');

-- ============================================
-- Seed Data: Sample Tools
-- ============================================
INSERT INTO tools (nama_alat, id_kategori, stok, harga_sewa_per_hari, deskripsi) VALUES
('Tenda Kapasitas 4 Orang', 1, 10, 50000, 'Tenda dome waterproof untuk 4 orang'),
('Tenda Kapasitas 2 Orang', 1, 15, 35000, 'Tenda ultralight untuk 2 orang'),
('Carrier 60L', 2, 20, 40000, 'Carrier dengan kapasitas 60 liter'),
('Carrier 80L', 2, 12, 50000, 'Carrier dengan kapasitas 80 liter'),
('Sepatu Gunung High Cut', 3, 25, 30000, 'Sepatu gunung tipe high cut waterproof'),
('Sleeping Bag -5°C', 4, 18, 25000, 'Sleeping bag untuk suhu hingga -5 derajat'),
('Kompor Gas Portable', 5, 30, 15000, 'Kompor gas portable dengan tabung'),
('Nesting Cookware Set', 6, 22, 20000, 'Set peralatan masak nesting 4 pcs'),
('Headlamp LED', 7, 35, 10000, 'Headlamp LED dengan mode red light'),
('Trekking Pole Aluminium', 8, 28, 15000, 'Trekking pole aluminium adjustable');
