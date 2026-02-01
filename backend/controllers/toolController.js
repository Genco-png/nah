const Tool = require('../models/Tool');
const path = require('path');
const fs = require('fs');

const toolController = {
    async getAll(req, res) {
        try {
            const { category } = req.query;
            const tools = await Tool.findAll(category);
            return res.json(tools);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async getById(req, res) {
        try {
            const { id } = req.params;
            const tool = await Tool.findById(id);

            if (!tool) {
                return res.status(404).json({ message: 'Alat tidak ditemukan' });
            }

            return res.json(tool);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async create(req, res) {
        try {
            const { nama_alat, id_kategori, stok, harga_sewa_per_hari, deskripsi } = req.body;

            if (!nama_alat || !id_kategori || !stok || !harga_sewa_per_hari) {
                return res.status(400).json({
                    message: 'Nama alat, kategori, stok, dan harga sewa wajib diisi'
                });
            }

            const gambar = req.file ? `/uploads/tools/${req.file.filename}` : null;

            const tool = await Tool.create({
                nama_alat,
                id_kategori,
                stok: parseInt(stok),
                harga_sewa_per_hari: parseFloat(harga_sewa_per_hari),
                gambar,
                deskripsi
            });

            return res.status(201).json({
                message: 'Alat berhasil ditambahkan',
                data: tool
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async update(req, res) {
        try {
            const { id } = req.params;
            const { nama_alat, id_kategori, stok, harga_sewa_per_hari, deskripsi } = req.body;

            const existing = await Tool.findById(id);
            if (!existing) {
                return res.status(404).json({ message: 'Alat tidak ditemukan' });
            }

            const updateData = {};
            if (nama_alat) updateData.nama_alat = nama_alat;
            if (id_kategori) updateData.id_kategori = id_kategori;
            if (stok !== undefined) updateData.stok = parseInt(stok);
            if (harga_sewa_per_hari) updateData.harga_sewa_per_hari = parseFloat(harga_sewa_per_hari);
            if (deskripsi !== undefined) updateData.deskripsi = deskripsi;

            // Jika ada file baru, hapus file lama dan update
            if (req.file) {
                if (existing.gambar) {
                    const oldPath = path.join(__dirname, '..', existing.gambar);
                    if (fs.existsSync(oldPath)) {
                        fs.unlinkSync(oldPath);
                    }
                }
                updateData.gambar = `/uploads/tools/${req.file.filename}`;
            }

            const tool = await Tool.update(id, updateData);

            return res.json({
                message: 'Alat berhasil diupdate',
                data: tool
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async delete(req, res) {
        try {
            const { id } = req.params;

            const existing = await Tool.findById(id);
            if (!existing) {
                return res.status(404).json({ message: 'Alat tidak ditemukan' });
            }

            // Hapus file gambar jika ada
            if (existing.gambar) {
                const filePath = path.join(__dirname, '..', existing.gambar);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }

            await Tool.delete(id);
            return res.json({ message: 'Alat berhasil dihapus' });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    }
};

module.exports = toolController;
