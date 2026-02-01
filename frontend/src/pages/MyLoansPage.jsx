import { useState, useEffect } from 'react';
import api from '../api/axios';
import { FileText, Calendar, DollarSign, Package, RotateCcw } from 'lucide-react';

export const MyLoansPage = () => {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedLoan, setSelectedLoan] = useState(null);
    const [showReturnModal, setShowReturnModal] = useState(false);
    const [returnDate, setReturnDate] = useState(new Date().toISOString().split('T')[0]);
    const [returnNote, setReturnNote] = useState('');

    useEffect(() => {
        fetchMyLoans();
    }, []);

    const fetchMyLoans = async () => {
        try {
            const response = await api.get('/loans/my-loans');
            setLoans(response.data);
        } catch (error) {
            console.error('Error fetching loans:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRequestReturn = async () => {
        try {
            await api.post('/returns/request', {
                id_loan: selectedLoan.id,
                tanggal_kembali_aktual: returnDate,
                keterangan: returnNote
            });
            alert('Pengajuan pengembalian berhasil! Menunggu validasi petugas.');
            setShowReturnModal(false);
            fetchMyLoans();
        } catch (error) {
            alert(error.response?.data?.message || 'Gagal mengajukan pengembalian');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
            returned: 'bg-gray-100 text-gray-800'
        };
        return badges[status] || 'bg-gray-100 text-gray-800';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Peminjaman Saya</h1>
                <p className="text-gray-600 mt-2">Riwayat dan status peminjaman Anda</p>
            </div>

            <div className="space-y-4">
                {loans.map(loan => (
                    <div key={loan.id} className="card">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <FileText className="h-5 w-5 text-gray-400" />
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Peminjaman #{loan.id}
                                    </h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(loan.status)}`}>
                                        {loan.status}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Calendar className="h-4 w-4 mr-2" />
                                        <div>
                                            <p className="text-xs text-gray-500">Tanggal Pinjam</p>
                                            <p className="font-medium">{new Date(loan.tanggal_pinjam).toLocaleDateString('id-ID')}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center text-sm text-gray-600">
                                        <Calendar className="h-4 w-4 mr-2" />
                                        <div>
                                            <p className="text-xs text-gray-500">Tanggal Kembali</p>
                                            <p className="font-medium">{new Date(loan.tanggal_kembali_rencana).toLocaleDateString('id-ID')}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center text-sm text-gray-600">
                                        <DollarSign className="h-4 w-4 mr-2" />
                                        <div>
                                            <p className="text-xs text-gray-500">Total Harga</p>
                                            <p className="font-medium">Rp {parseInt(loan.total_harga).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>

                                {loan.keterangan && (
                                    <p className="text-sm text-gray-600 mt-3">
                                        <span className="font-medium">Keterangan:</span> {loan.keterangan}
                                    </p>
                                )}
                            </div>

                            <div className="flex flex-col gap-2">
                                {loan.status === 'approved' && (
                                    <button
                                        onClick={() => {
                                            setSelectedLoan(loan);
                                            setShowReturnModal(true);
                                        }}
                                        className="btn btn-primary flex items-center justify-center"
                                    >
                                        <RotateCcw className="h-4 w-4 mr-2" />
                                        Kembalikan
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {loans.length === 0 && (
                <div className="text-center py-12">
                    <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Belum ada peminjaman</p>
                </div>
            )}

            {/* Return Modal */}
            {showReturnModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl max-w-md w-full p-6">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Ajukan Pengembalian</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tanggal Kembali Aktual
                                </label>
                                <input
                                    type="date"
                                    value={returnDate}
                                    onChange={(e) => setReturnDate(e.target.value)}
                                    className="input"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Keterangan (Opsional)
                                </label>
                                <textarea
                                    value={returnNote}
                                    onChange={(e) => setReturnNote(e.target.value)}
                                    className="input"
                                    rows="3"
                                    placeholder="Kondisi alat, dll..."
                                />
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setShowReturnModal(false)}
                                className="flex-1 btn btn-secondary"
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleRequestReturn}
                                className="flex-1 btn btn-primary"
                            >
                                Ajukan
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
