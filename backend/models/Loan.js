const db = require('../config/db');

const Loan = {
    async findAll(status = null) {
        let query = `
      SELECT l.*, u.username 
      FROM loans l 
      LEFT JOIN users u ON l.id_user = u.id
    `;
        const params = [];

        if (status) {
            query += ' WHERE l.status = ?';
            params.push(status);
        }

        query += ' ORDER BY l.created_at DESC';

        const [rows] = await db.query(query, params);
        return rows;
    },

    async findByUser(userId, status = null) {
        let query = `
      SELECT l.* 
      FROM loans l 
      WHERE l.id_user = ?
    `;
        const params = [userId];

        if (status) {
            query += ' AND l.status = ?';
            params.push(status);
        }

        query += ' ORDER BY l.created_at DESC';

        const [rows] = await db.query(query, params);
        return rows;
    },

    async findById(id) {
        const [loanRows] = await db.query(
            `SELECT l.*, u.username 
       FROM loans l 
       LEFT JOIN users u ON l.id_user = u.id 
       WHERE l.id = ?`,
            [id]
        );

        if (!loanRows[0]) return null;

        const [itemRows] = await db.query(
            `SELECT li.*, t.nama_alat, t.gambar 
       FROM loan_items li 
       LEFT JOIN tools t ON li.id_tool = t.id 
       WHERE li.id_loan = ?`,
            [id]
        );

        return {
            ...loanRows[0],
            items: itemRows
        };
    },

    async create({ id_user, tanggal_pinjam, tanggal_kembali_rencana, keterangan, items }) {
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            // Hitung total harga
            let total_harga = 0;
            for (const item of items) {
                const [toolRows] = await connection.query(
                    'SELECT harga_sewa_per_hari FROM tools WHERE id = ?',
                    [item.id_tool]
                );

                if (!toolRows[0]) {
                    throw new Error(`Tool dengan ID ${item.id_tool} tidak ditemukan`);
                }

                const harga_per_hari = toolRows[0].harga_sewa_per_hari;

                // Hitung jumlah hari
                const date1 = new Date(tanggal_pinjam);
                const date2 = new Date(tanggal_kembali_rencana);
                const diffTime = Math.abs(date2 - date1);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

                const subtotal = harga_per_hari * item.jumlah * diffDays;
                total_harga += subtotal;
            }

            // Insert loan
            const [loanResult] = await connection.query(
                `INSERT INTO loans (id_user, tanggal_pinjam, tanggal_kembali_rencana, total_harga, keterangan) 
         VALUES (?, ?, ?, ?, ?)`,
                [id_user, tanggal_pinjam, tanggal_kembali_rencana, total_harga, keterangan]
            );

            const loanId = loanResult.insertId;

            // Insert loan items
            for (const item of items) {
                const [toolRows] = await connection.query(
                    'SELECT harga_sewa_per_hari FROM tools WHERE id = ?',
                    [item.id_tool]
                );

                const harga_per_hari = toolRows[0].harga_sewa_per_hari;

                const date1 = new Date(tanggal_pinjam);
                const date2 = new Date(tanggal_kembali_rencana);
                const diffTime = Math.abs(date2 - date1);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

                const subtotal = harga_per_hari * item.jumlah * diffDays;

                await connection.query(
                    `INSERT INTO loan_items (id_loan, id_tool, jumlah, harga_per_hari, subtotal) 
           VALUES (?, ?, ?, ?, ?)`,
                    [loanId, item.id_tool, item.jumlah, harga_per_hari, subtotal]
                );
            }

            await connection.commit();
            return { id: loanId, total_harga };

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    async updateStatus(id, status) {
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            // Update status loan
            await connection.query(
                'UPDATE loans SET status = ? WHERE id = ?',
                [status, id]
            );

            // Jika approved, kurangi stok
            if (status === 'approved') {
                const [items] = await connection.query(
                    'SELECT id_tool, jumlah FROM loan_items WHERE id_loan = ?',
                    [id]
                );

                for (const item of items) {
                    await connection.query(
                        'UPDATE tools SET stok = stok - ? WHERE id = ?',
                        [item.jumlah, item.id_tool]
                    );
                }
            }

            await connection.commit();
            return { id, status };

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    }
};

module.exports = Loan;
