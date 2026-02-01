const Return = require('../models/Return');
const Loan = require('../models/Loan');

const returnController = {
    async requestReturn(req, res) {
        try {
            const { id_loan, tanggal_kembali_aktual, keterangan } = req.body;

            if (!id_loan || !tanggal_kembali_aktual) {
                return res.status(400).json({
                    message: 'ID peminjaman dan tanggal kembali aktual wajib diisi'
                });
            }

            // Cek apakah loan milik user yang login
            const loan = await Loan.findById(id_loan);
            if (!loan) {
                return res.status(404).json({ message: 'Peminjaman tidak ditemukan' });
            }

            if (req.user.role === 'peminjam' && loan.id_user !== req.user.id) {
                return res.status(403).json({ message: 'Akses ditolak' });
            }

            const returnData = await Return.requestReturn({
                id_loan,
                tanggal_kembali_aktual,
                keterangan
            });

            return res.status(201).json({
                message: 'Pengajuan pengembalian berhasil. Menunggu validasi petugas.',
                data: returnData
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: err.message || 'Terjadi kesalahan pada server' });
        }
    },

    async validateReturn(req, res) {
        try {
            const { id } = req.params;

            const result = await Return.validateReturn(id);

            return res.json({
                message: 'Pengembalian berhasil divalidasi. Stok telah dikembalikan.',
                data: result
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: err.message || 'Terjadi kesalahan pada server' });
        }
    },

    async getAll(req, res) {
        try {
            const { status } = req.query;
            const returns = await Return.findAll(status);
            return res.json(returns);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    },

    async getByLoan(req, res) {
        try {
            const { loanId } = req.params;
            const returnData = await Return.findByLoan(loanId);

            if (!returnData) {
                return res.status(404).json({ message: 'Data pengembalian tidak ditemukan' });
            }

            return res.json(returnData);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
        }
    }
};

module.exports = returnController;
