const db = require('../config/db');

const Tool = {
    async findAll(categoryId = null) {
        let query = `
      SELECT t.*, c.nama_kategori 
      FROM tools t 
      LEFT JOIN categories c ON t.id_kategori = c.id
    `;
        const params = [];

        if (categoryId) {
            query += ' WHERE t.id_kategori = ?';
            params.push(categoryId);
        }

        query += ' ORDER BY t.nama_alat ASC';

        const [rows] = await db.query(query, params);
        return rows;
    },

    async findById(id) {
        const [rows] = await db.query(
            `SELECT t.*, c.nama_kategori 
       FROM tools t 
       LEFT JOIN categories c ON t.id_kategori = c.id 
       WHERE t.id = ?`,
            [id]
        );
        return rows[0];
    },

    async create({ nama_alat, id_kategori, stok, harga_sewa_per_hari, gambar, deskripsi }) {
        const [result] = await db.query(
            `INSERT INTO tools (nama_alat, id_kategori, stok, harga_sewa_per_hari, gambar, deskripsi) 
       VALUES (?, ?, ?, ?, ?, ?)`,
            [nama_alat, id_kategori, stok, harga_sewa_per_hari, gambar, deskripsi]
        );
        return { id: result.insertId, nama_alat, id_kategori, stok, harga_sewa_per_hari, gambar, deskripsi };
    },

    async update(id, { nama_alat, id_kategori, stok, harga_sewa_per_hari, gambar, deskripsi }) {
        const updates = [];
        const params = [];

        if (nama_alat !== undefined) {
            updates.push('nama_alat = ?');
            params.push(nama_alat);
        }
        if (id_kategori !== undefined) {
            updates.push('id_kategori = ?');
            params.push(id_kategori);
        }
        if (stok !== undefined) {
            updates.push('stok = ?');
            params.push(stok);
        }
        if (harga_sewa_per_hari !== undefined) {
            updates.push('harga_sewa_per_hari = ?');
            params.push(harga_sewa_per_hari);
        }
        if (gambar !== undefined) {
            updates.push('gambar = ?');
            params.push(gambar);
        }
        if (deskripsi !== undefined) {
            updates.push('deskripsi = ?');
            params.push(deskripsi);
        }

        params.push(id);

        await db.query(
            `UPDATE tools SET ${updates.join(', ')} WHERE id = ?`,
            params
        );

        return this.findById(id);
    },

    async updateStock(id, jumlah) {
        await db.query('UPDATE tools SET stok = stok + ? WHERE id = ?', [jumlah, id]);
        return this.findById(id);
    },

    async delete(id) {
        await db.query('DELETE FROM tools WHERE id = ?', [id]);
        return { id };
    },

    async checkAvailability(id, jumlah) {
        const [rows] = await db.query('SELECT stok FROM tools WHERE id = ?', [id]);
        if (!rows[0]) return false;
        return rows[0].stok >= jumlah;
    }
};

module.exports = Tool;
