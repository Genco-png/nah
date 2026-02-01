const Loan = require('../models/Loan');
const Tool = require('../models/Tool');

const loanController = {
    async create(req, res) {
        try {
            const { tanggal_pinjam, tanggal_kembali_rencana, keterangan, items } = req.body;
            const id_user = req.user.id;

            if (!tanggal_pinjam || !tanggal_kembali_rencana || !items || items.length === 0) {
                return res.status(400).json({
                    message: 'Tanggal pinjam, tanggal kembali, dan items wajib diisi'
                });
            }

            // Validasi ketersediaan stok
            for (const item of items) {
                const available = await Tool.checkAvailability(item.id_tool, item.jumlah);
                if (!available) {
                    const tool = await Tool.findById(item.id_tool);
                    return res.status(400).json({
                        message: `Stok ${tool.nama_alat} tidak mencukupi`
                    });
                }
            }

            const loan = await Loan.create({
                id_user,
                tanggal_pinjam,
                tanggal_kembali_rencana,
                keterangan,
                items
            });

            return res.status(201).json({
                message: 'Peminjaman berhasil dibuat. Menunggu persetujuan admin/petugas.',
                data: loan
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: err.message || 'Terjadi kesalahan pada server' });
        }
    },

    async getAll(req, res) {
        try {
            const { status } = req.query;
            const loans = await Loan.findAll(status);
            return res.json(loans);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async getMyLoans(req, res) {
        try {
            const { status } = req.query;
            const loans = await Loan.findByUser(req.user.id, status);
            return res.json(loans);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async getById(req, res) {
        try {
            const { id } = req.params;
            const loan = await Loan.findById(id);

            if (!loan) {
                return res.status(404).json({ message: 'Peminjaman tidak ditemukan' });
            }

            // Jika peminjam, hanya bisa lihat pinjaman sendiri
            if (req.user.role === 'peminjam' && loan.id_user !== req.user.id) {
                return res.status(403).json({ message: 'Akses ditolak' });
            }

            return res.json(loan);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async approve(req, res) {
        try {
            const { id } = req.params;

            const loan = await Loan.findById(id);
            if (!loan) {
                return res.status(404).json({ message: 'Peminjaman tidak ditemukan' });
            }

            if (loan.status !== 'pending') {
                return res.status(400).json({
                    message: `Peminjaman sudah ${loan.status}`
                });
            }

            // Validasi ulang ketersediaan stok
            for (const item of loan.items) {
                const available = await Tool.checkAvailability(item.id_tool, item.jumlah);
                if (!available) {
                    const tool = await Tool.findById(item.id_tool);
                    return res.status(400).json({
                        message: `Stok ${tool.nama_alat} tidak mencukupi`
                    });
                }
            }

            await Loan.updateStatus(id, 'approved');

            return res.json({
                message: 'Peminjaman berhasil disetujui. Stok telah dikurangi.'
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: err.message || 'Terjadi kesalahan pada server' });
        }
    },

    async reject(req, res) {
        try {
            const { id } = req.params;

            const loan = await Loan.findById(id);
            if (!loan) {
                return res.status(404).json({ message: 'Peminjaman tidak ditemukan' });
            }

            if (loan.status !== 'pending') {
                return res.status(400).json({
                    message: `Peminjaman sudah ${loan.status}`
                });
            }

            await Loan.updateStatus(id, 'rejected');

            return res.json({
                message: 'Peminjaman ditolak'
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    }
};

module.exports = loanController;
