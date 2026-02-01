import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mountain, LogOut, Home, Package, ShoppingCart, FileText, Users, FolderTree } from 'lucide-react';

export const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2">
                            <Mountain className="h-8 w-8 text-primary-600" />
                            <span className="text-xl font-bold text-gray-900">Peminjaman Alat</span>
                        </Link>

                        {user && (
                            <div className="hidden md:ml-10 md:flex md:space-x-4">
                                <Link to="/" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">
                                    <Home className="h-4 w-4 mr-2" />
                                    Dashboard
                                </Link>

                                <Link to="/tools" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">
                                    <Package className="h-4 w-4 mr-2" />
                                    Alat
                                </Link>

                                {user.role === 'peminjam' && (
                                    <Link to="/my-loans" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">
                                        <ShoppingCart className="h-4 w-4 mr-2" />
                                        Peminjaman Saya
                                    </Link>
                                )}

                                {(user.role === 'admin' || user.role === 'petugas') && (
                                    <>
                                        <Link to="/loans" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">
                                            <FileText className="h-4 w-4 mr-2" />
                                            Kelola Peminjaman
                                        </Link>

                                        <Link to="/returns" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">
                                            <FileText className="h-4 w-4 mr-2" />
                                            Pengembalian
                                        </Link>
                                    </>
                                )}

                                {user.role === 'admin' && (
                                    <>
                                        <Link to="/categories" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">
                                            <FolderTree className="h-4 w-4 mr-2" />
                                            Kategori
                                        </Link>

                                        <Link to="/users" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-primary-600 hover:bg-gray-50">
                                            <Users className="h-4 w-4 mr-2" />
                                            Users
                                        </Link>
                                    </>
                                )}
                            </div>
                        )}
                    </div>

                    {user && (
                        <div className="flex items-center space-x-4">
                            <div className="text-sm">
                                <p className="font-medium text-gray-900">{user.username}</p>
                                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50"
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};
