const db = require('../config/db');

const Return = {
    async findAll(status = null) {
        let query = `
      SELECT r.*, l.id_user, l.tanggal_pinjam, l.tanggal_kembali_rencana, u.username
      FROM returns r
      LEFT JOIN loans l ON r.id_loan = l.id
      LEFT JOIN users u ON l.id_user = u.id
    `;
        const params = [];

        if (status) {
            query += ' WHERE r.status = ?';
            params.push(status);
        }

        query += ' ORDER BY r.created_at DESC';

        const [rows] = await db.query(query, params);
        return rows;
    },

    async findByLoan(loanId) {
        const [rows] = await db.query(
            `SELECT r.*, l.id_user, l.tanggal_pinjam, l.tanggal_kembali_rencana, u.username
       FROM returns r
       LEFT JOIN loans l ON r.id_loan = l.id
       LEFT JOIN users u ON l.id_user = u.id
       WHERE r.id_loan = ?`,
            [loanId]
        );
        return rows[0];
    },

    async requestReturn({ id_loan, tanggal_kembali_aktual, keterangan }) {
        // Cek apakah loan exists dan statusnya approved
        const [loanRows] = await db.query(
            'SELECT * FROM loans WHERE id = ? AND status = ?',
            [id_loan, 'approved']
        );

        if (!loanRows[0]) {
            throw new Error('Peminjaman tidak ditemukan atau belum disetujui');
        }

        // Cek apakah sudah ada pengajuan return
        const [existingReturn] = await db.query(
            'SELECT * FROM returns WHERE id_loan = ?',
            [id_loan]
        );

        if (existingReturn[0]) {
            throw new Error('Pengajuan pengembalian sudah ada');
        }

        // Hitung denda
        const denda = await this.calculateDenda(id_loan, tanggal_kembali_aktual);

        // Insert return dengan status pending
        const [result] = await db.query(
            `INSERT INTO returns (id_loan, tanggal_kembali_aktual, denda, status, keterangan) 
       VALUES (?, ?, ?, 'pending', ?)`,
            [id_loan, tanggal_kembali_aktual, denda, keterangan]
        );

        return { id: result.insertId, id_loan, tanggal_kembali_aktual, denda, status: 'pending' };
    },

    async validateReturn(id) {
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            // Get return data
            const [returnRows] = await connection.query(
                'SELECT * FROM returns WHERE id = ?',
                [id]
            );

            if (!returnRows[0]) {
                throw new Error('Data pengembalian tidak ditemukan');
            }

            if (returnRows[0].status === 'validated') {
                throw new Error('Pengembalian sudah divalidasi');
            }

            const id_loan = returnRows[0].id_loan;

            // Update status return menjadi validated
            await connection.query(
                'UPDATE returns SET status = ?, validated_at = NOW() WHERE id = ?',
                ['validated', id]
            );

            // Update status loan menjadi returned
            await connection.query(
                'UPDATE loans SET status = ? WHERE id = ?',
                ['returned', id_loan]
            );

            // Kembalikan stok alat
            const [items] = await connection.query(
                'SELECT id_tool, jumlah FROM loan_items WHERE id_loan = ?',
                [id_loan]
            );

            for (const item of items) {
                await connection.query(
                    'UPDATE tools SET stok = stok + ? WHERE id = ?',
                    [item.jumlah, item.id_tool]
                );
            }

            await connection.commit();
            return { id, status: 'validated' };

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    async calculateDenda(loanId, tanggalKembaliAktual) {
        const [loanRows] = await db.query(
            'SELECT tanggal_kembali_rencana FROM loans WHERE id = ?',
            [loanId]
        );

        if (!loanRows[0]) {
            throw new Error('Peminjaman tidak ditemukan');
        }

        const tanggalRencana = new Date(loanRows[0].tanggal_kembali_rencana);
        const tanggalAktual = new Date(tanggalKembaliAktual);

        // Hitung selisih hari
        const diffTime = tanggalAktual - tanggalRencana;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) {
            return 0; // Tidak terlambat
        }

        // Hitung denda: selisih_hari * harga_per_hari * jumlah
        const [items] = await db.query(
            'SELECT harga_per_hari, jumlah FROM loan_items WHERE id_loan = ?',
            [loanId]
        );

        let totalDenda = 0;
        for (const item of items) {
            totalDenda += diffDays * item.harga_per_hari * item.jumlah;
        }

        return totalDenda;
    }
};

module.exports = Return;
