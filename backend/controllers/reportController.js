const XLSX = require('xlsx');
const db = require('../config/db');

const reportController = {
    async exportLoans(req, res) {
        try {
            const { start_date, end_date, status } = req.query;

            let query = `
        SELECT 
          l.id,
          u.username,
          l.tanggal_pinjam,
          l.tanggal_kembali_rencana,
          l.status,
          l.total_harga,
          l.created_at
        FROM loans l
        LEFT JOIN users u ON l.id_user = u.id
        WHERE 1=1
      `;
            const params = [];

            if (start_date) {
                query += ' AND l.tanggal_pinjam >= ?';
                params.push(start_date);
            }

            if (end_date) {
                query += ' AND l.tanggal_pinjam <= ?';
                params.push(end_date);
            }

            if (status) {
                query += ' AND l.status = ?';
                params.push(status);
            }

            query += ' ORDER BY l.created_at DESC';

            const [rows] = await db.query(query, params);

            // Format data untuk Excel
            const data = rows.map(row => ({
                'ID': row.id,
                'Peminjam': row.username,
                'Tanggal Pinjam': row.tanggal_pinjam,
                'Tanggal Kembali Rencana': row.tanggal_kembali_rencana,
                'Status': row.status,
                'Total Harga': row.total_harga,
                'Dibuat Pada': row.created_at
            }));

            // Buat workbook
            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Laporan Peminjaman');

            // Generate buffer
            const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

            res.setHeader('Content-Disposition', 'attachment; filename=laporan-peminjaman.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

            return res.send(buffer);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async exportReturns(req, res) {
        try {
            const { start_date, end_date, status } = req.query;

            let query = `
        SELECT 
          r.id,
          u.username,
          l.tanggal_pinjam,
          l.tanggal_kembali_rencana,
          r.tanggal_kembali_aktual,
          r.denda,
          r.status,
          r.created_at
        FROM returns r
        LEFT JOIN loans l ON r.id_loan = l.id
        LEFT JOIN users u ON l.id_user = u.id
        WHERE 1=1
      `;
            const params = [];

            if (start_date) {
                query += ' AND r.tanggal_kembali_aktual >= ?';
                params.push(start_date);
            }

            if (end_date) {
                query += ' AND r.tanggal_kembali_aktual <= ?';
                params.push(end_date);
            }

            if (status) {
                query += ' AND r.status = ?';
                params.push(status);
            }

            query += ' ORDER BY r.created_at DESC';

            const [rows] = await db.query(query, params);

            // Format data untuk Excel
            const data = rows.map(row => ({
                'ID': row.id,
                'Peminjam': row.username,
                'Tanggal Pinjam': row.tanggal_pinjam,
                'Tanggal Kembali Rencana': row.tanggal_kembali_rencana,
                'Tanggal Kembali Aktual': row.tanggal_kembali_aktual,
                'Denda': row.denda,
                'Status': row.status,
                'Dibuat Pada': row.created_at
            }));

            // Buat workbook
            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Laporan Pengembalian');

            // Generate buffer
            const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

            res.setHeader('Content-Disposition', 'attachment; filename=laporan-pengembalian.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

            return res.send(buffer);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async exportTools(req, res) {
        try {
            const [rows] = await db.query(`
        SELECT 
          t.id,
          t.nama_alat,
          c.nama_kategori,
          t.stok,
          t.harga_sewa_per_hari,
          t.deskripsi,
          t.created_at
        FROM tools t
        LEFT JOIN categories c ON t.id_kategori = c.id
        ORDER BY t.nama_alat ASC
      `);

            // Format data untuk Excel
            const data = rows.map(row => ({
                'ID': row.id,
                'Nama Alat': row.nama_alat,
                'Kategori': row.nama_kategori,
                'Stok': row.stok,
                'Harga Sewa/Hari': row.harga_sewa_per_hari,
                'Deskripsi': row.deskripsi,
                'Dibuat Pada': row.created_at
            }));

            // Buat workbook
            const ws = XLSX.utils.json_to_sheet(data);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Laporan Stok Alat');

            // Generate buffer
            const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

            res.setHeader('Content-Disposition', 'attachment; filename=laporan-stok-alat.xlsx');
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');

            return res.send(buffer);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    }
};

module.exports = reportController;
