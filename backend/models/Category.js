const db = require('../config/db');

const Category = {
    async findAll() {
        const [rows] = await db.query('SELECT * FROM categories ORDER BY nama_kategori ASC');
        return rows;
    },

    async findById(id) {
        const [rows] = await db.query('SELECT * FROM categories WHERE id = ?', [id]);
        return rows[0];
    },

    async create({ nama_kategori }) {
        const [result] = await db.query(
            'INSERT INTO categories (nama_kategori) VALUES (?)',
            [nama_kategori]
        );
        return { id: result.insertId, nama_kategori };
    },

    async update(id, { nama_kategori }) {
        await db.query(
            'UPDATE categories SET nama_kategori = ? WHERE id = ?',
            [nama_kategori, id]
        );
        return { id, nama_kategori };
    },

    async delete(id) {
        await db.query('DELETE FROM categories WHERE id = ?', [id]);
        return { id };
    }
};

module.exports = Category;
