import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function LoansManagementPage() {
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchLoans();
    }, [filter]);

    const fetchLoans = async () => {
        try {
            const response = await api.get('/loans');
            let filtered = response.data;

            if (filter !== 'all') {
                filtered = response.data.filter(loan => loan.status === filter);
            }

            setLoans(filtered);
        } catch (error) {
            console.error('Error fetching loans:', error);
            alert('Gagal memuat data peminjaman');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (id) => {
        if (!confirm('Setujui peminjaman ini?')) return;

        try {
            await api.put(`/loans/${id}/approve`);
            alert('Peminjaman berhasil disetujui');
            fetchLoans();
        } catch (error) {
            console.error('Error approving loan:', error);
            alert(error.response?.data?.message || 'Gagal menyetujui peminjaman');
        }
    };

    const handleReject = async (id) => {
        const keterangan = prompt('Alasan penolakan:');
        if (!keterangan) return;

        try {
            await api.put(`/loans/${id}/reject`, { keterangan });
            alert('Peminjaman ditolak');
            fetchLoans();
        } catch (error) {
            console.error('Error rejecting loan:', error);
            alert(error.response?.data?.message || 'Gagal menolak peminjaman');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800',
            returned: 'bg-blue-100 text-blue-800'
        };

        const labels = {
            pending: 'Pending',
            approved: 'Disetujui',
            rejected: 'Ditolak',
            returned: 'Dikembalikan'
        };

        return (
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${badges[status]}`}>
                {labels[status]}
            </span>
        );
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-6">Kelola Peminjaman</h1>

            {/* Filter */}
            <div className="mb-6 flex gap-2">
                <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                >
                    Semua
                </button>
                <button
                    onClick={() => setFilter('pending')}
                    className={`px-4 py-2 rounded ${filter === 'pending' ? 'btn-primary' : 'btn-secondary'}`}
                >
                    Pending
                </button>
                <button
                    onClick={() => setFilter('approved')}
                    className={`px-4 py-2 rounded ${filter === 'approved' ? 'btn-primary' : 'btn-secondary'}`}
                >
                    Disetujui
                </button>
                <button
                    onClick={() => setFilter('rejected')}
                    className={`px-4 py-2 rounded ${filter === 'rejected' ? 'btn-primary' : 'btn-secondary'}`}
                >
                    Ditolak
                </button>
                <button
                    onClick={() => setFilter('returned')}
                    className={`px-4 py-2 rounded ${filter === 'returned' ? 'btn-primary' : 'btn-secondary'}`}
                >
                    Dikembalikan
                </button>
            </div>

            {/* Table */}
            <div className="card overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left p-4">ID</th>
                            <th className="text-left p-4">Peminjam</th>
                            <th className="text-left p-4">Tanggal Pinjam</th>
                            <th className="text-left p-4">Tanggal Kembali</th>
                            <th className="text-left p-4">Total Harga</th>
                            <th className="text-left p-4">Status</th>
                            <th className="text-center p-4">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loans.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center p-8 text-gray-500">
                                    Tidak ada data peminjaman
                                </td>
                            </tr>
                        ) : (
                            loans.map((loan) => (
                                <tr key={loan.id} className="border-b hover:bg-gray-50">
                                    <td className="p-4">{loan.id}</td>
                                    <td className="p-4">{loan.username}</td>
                                    <td className="p-4">
                                        {new Date(loan.tanggal_pinjam).toLocaleDateString('id-ID')}
                                    </td>
                                    <td className="p-4">
                                        {new Date(loan.tanggal_kembali_rencana).toLocaleDateString('id-ID')}
                                    </td>
                                    <td className="p-4 font-medium">
                                        Rp {Number(loan.total_harga).toLocaleString('id-ID')}
                                    </td>
                                    <td className="p-4">{getStatusBadge(loan.status)}</td>
                                    <td className="p-4">
                                        {loan.status === 'pending' && (
                                            <div className="flex justify-center gap-2">
                                                <button
                                                    onClick={() => handleApprove(loan.id)}
                                                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                                                >
                                                    Setujui
                                                </button>
                                                <button
                                                    onClick={() => handleReject(loan.id)}
                                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                                                >
                                                    Tolak
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
