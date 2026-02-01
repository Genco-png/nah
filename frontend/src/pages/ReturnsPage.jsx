import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function ReturnsPage() {
    const [returns, setReturns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('pending');

    useEffect(() => {
        fetchReturns();
    }, [filter]);

    const fetchReturns = async () => {
        try {
            const response = await api.get('/returns');
            let filtered = response.data;

            if (filter !== 'all') {
                filtered = response.data.filter(ret => ret.status === filter);
            }

            setReturns(filtered);
        } catch (error) {
            console.error('Error fetching returns:', error);
            alert('Gagal memuat data pengembalian');
        } finally {
            setLoading(false);
        }
    };

    const handleValidate = async (id) => {
        if (!confirm('Validasi pengembalian ini?')) return;

        try {
            await api.put(`/returns/${id}/validate`);
            alert('Pengembalian berhasil divalidasi');
            fetchReturns();
        } catch (error) {
            console.error('Error validating return:', error);
            alert(error.response?.data?.message || 'Gagal memvalidasi pengembalian');
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-100 text-yellow-800',
            validated: 'bg-green-100 text-green-800'
        };

        const labels = {
            pending: 'Pending',
            validated: 'Tervalidasi'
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
            <h1 className="text-3xl font-bold mb-6">Validasi Pengembalian</h1>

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
                    onClick={() => setFilter('validated')}
                    className={`px-4 py-2 rounded ${filter === 'validated' ? 'btn-primary' : 'btn-secondary'}`}
                >
                    Tervalidasi
                </button>
            </div>

            {/* Table */}
            <div className="card overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left p-4">ID</th>
                            <th className="text-left p-4">Peminjam</th>
                            <th className="text-left p-4">Tgl Pinjam</th>
                            <th className="text-left p-4">Tgl Rencana</th>
                            <th className="text-left p-4">Tgl Kembali Aktual</th>
                            <th className="text-left p-4">Denda</th>
                            <th className="text-left p-4">Status</th>
                            <th className="text-center p-4">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {returns.length === 0 ? (
                            <tr>
                                <td colSpan="8" className="text-center p-8 text-gray-500">
                                    Tidak ada data pengembalian
                                </td>
                            </tr>
                        ) : (
                            returns.map((ret) => (
                                <tr key={ret.id} className="border-b hover:bg-gray-50">
                                    <td className="p-4">{ret.id_loan}</td>
                                    <td className="p-4">{ret.username}</td>
                                    <td className="p-4">
                                        {new Date(ret.tanggal_pinjam).toLocaleDateString('id-ID')}
                                    </td>
                                    <td className="p-4">
                                        {new Date(ret.tanggal_kembali_rencana).toLocaleDateString('id-ID')}
                                    </td>
                                    <td className="p-4 font-medium">
                                        {new Date(ret.tanggal_kembali_aktual).toLocaleDateString('id-ID')}
                                    </td>
                                    <td className="p-4">
                                        <span className={ret.denda > 0 ? 'text-red-600 font-bold' : 'text-gray-600'}>
                                            Rp {Number(ret.denda).toLocaleString('id-ID')}
                                        </span>
                                    </td>
                                    <td className="p-4">{getStatusBadge(ret.status)}</td>
                                    <td className="p-4">
                                        {ret.status === 'pending' && (
                                            <div className="flex justify-center">
                                                <button
                                                    onClick={() => handleValidate(ret.id)}
                                                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm"
                                                >
                                                    Validasi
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
