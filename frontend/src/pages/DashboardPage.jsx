import { useAuth } from '../context/AuthContext';
import { Package, ShoppingCart, FileText, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DashboardPage = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2">Selamat datang, {user?.username}!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Alat</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">-</p>
                        </div>
                        <div className="p-3 bg-primary-100 rounded-lg">
                            <Package className="h-6 w-6 text-primary-600" />
                        </div>
                    </div>
                </div>

                <div className="card hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Peminjaman Aktif</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">-</p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <ShoppingCart className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="card hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Pending Approval</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">-</p>
                        </div>
                        <div className="p-3 bg-yellow-100 rounded-lg">
                            <FileText className="h-6 w-6 text-yellow-600" />
                        </div>
                    </div>
                </div>

                <div className="card hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Total Transaksi</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">-</p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-lg">
                            <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
                    <div className="space-y-3">
                        <Link
                            to="/tools"
                            className="block p-4 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
                        >
                            <div className="flex items-center">
                                <Package className="h-5 w-5 text-primary-600 mr-3" />
                                <div>
                                    <p className="font-medium text-gray-900">Lihat Alat</p>
                                    <p className="text-sm text-gray-600">Browse semua alat pendakian</p>
                                </div>
                            </div>
                        </Link>

                        {user?.role === 'peminjam' && (
                            <Link
                                to="/my-loans"
                                className="block p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                            >
                                <div className="flex items-center">
                                    <ShoppingCart className="h-5 w-5 text-blue-600 mr-3" />
                                    <div>
                                        <p className="font-medium text-gray-900">Peminjaman Saya</p>
                                        <p className="text-sm text-gray-600">Lihat riwayat peminjaman</p>
                                    </div>
                                </div>
                            </Link>
                        )}

                        {(user?.role === 'admin' || user?.role === 'petugas') && (
                            <>
                                <Link
                                    to="/loans"
                                    className="block p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg transition-colors"
                                >
                                    <div className="flex items-center">
                                        <FileText className="h-5 w-5 text-yellow-600 mr-3" />
                                        <div>
                                            <p className="font-medium text-gray-900">Kelola Peminjaman</p>
                                            <p className="text-sm text-gray-600">Approve/reject peminjaman</p>
                                        </div>
                                    </div>
                                </Link>

                                <Link
                                    to="/returns"
                                    className="block p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                                >
                                    <div className="flex items-center">
                                        <FileText className="h-5 w-5 text-green-600 mr-3" />
                                        <div>
                                            <p className="font-medium text-gray-900">Validasi Pengembalian</p>
                                            <p className="text-sm text-gray-600">Validasi pengembalian alat</p>
                                        </div>
                                    </div>
                                </Link>
                            </>
                        )}
                    </div>
                </div>

                <div className="card">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Informasi</h2>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">Role Anda</p>
                            <p className="text-lg font-semibold text-gray-900 capitalize mt-1">{user?.role}</p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                            <p className="text-sm text-gray-600">Username</p>
                            <p className="text-lg font-semibold text-gray-900 mt-1">{user?.username}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
