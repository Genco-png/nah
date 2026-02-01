const Category = require('../models/Category');

const categoryController = {
    async getAll(req, res) {
        try {
            const categories = await Category.findAll();
            return res.json(categories);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async getById(req, res) {
        try {
            const { id } = req.params;
            const category = await Category.findById(id);

            if (!category) {
                return res.status(404).json({ message: 'Kategori tidak ditemukan' });
            }

            return res.json(category);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async create(req, res) {
        try {
            const { nama_kategori } = req.body;

            if (!nama_kategori) {
                return res.status(400).json({ message: 'Nama kategori wajib diisi' });
            }

            const category = await Category.create({ nama_kategori });
            return res.status(201).json({
                message: 'Kategori berhasil dibuat',
                data: category
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async update(req, res) {
        try {
            const { id } = req.params;
            const { nama_kategori } = req.body;

            if (!nama_kategori) {
                return res.status(400).json({ message: 'Nama kategori wajib diisi' });
            }

            const existing = await Category.findById(id);
            if (!existing) {
                return res.status(404).json({ message: 'Kategori tidak ditemukan' });
            }

            const category = await Category.update(id, { nama_kategori });
            return res.json({
                message: 'Kategori berhasil diupdate',
                data: category
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async delete(req, res) {
        try {
            const { id } = req.params;

            const existing = await Category.findById(id);
            if (!existing) {
                return res.status(404).json({ message: 'Kategori tidak ditemukan' });
            }

            await Category.delete(id);
            return res.json({ message: 'Kategori berhasil dihapus' });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    }
};

module.exports = categoryController;
