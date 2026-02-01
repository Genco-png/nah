import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Package, Search } from 'lucide-react';

export const ToolsPage = () => {
    const [tools, setTools] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTools();
        fetchCategories();
    }, [selectedCategory]);

    const fetchTools = async () => {
        try {
            const url = selectedCategory
                ? `/tools?category=${selectedCategory}`
                : '/tools';
            const response = await api.get(url);
            setTools(response.data);
        } catch (error) {
            console.error('Error fetching tools:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const filteredTools = tools.filter(tool =>
        tool.nama_alat.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                <h1 className="text-3xl font-bold text-gray-900">Daftar Alat Pendakian</h1>
                <p className="text-gray-600 mt-2">Browse dan pilih alat yang ingin dipinjam</p>
            </div>

            <div className="mb-6 flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Cari alat..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input pl-10"
                    />
                </div>

                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="input sm:w-64"
                >
                    <option value="">Semua Kategori</option>
                    {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.nama_kategori}</option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTools.map(tool => (
                    <div key={tool.id} className="card hover:shadow-lg transition-shadow">
                        <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                            {tool.gambar ? (
                                <img
                                    src={`http://localhost:3000${tool.gambar}`}
                                    alt={tool.nama_alat}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <Package className="h-16 w-16 text-gray-400" />
                            )}
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{tool.nama_alat}</h3>
                        <p className="text-sm text-gray-600 mb-2">{tool.nama_kategori}</p>

                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm text-gray-600">Stok: <span className="font-semibold">{tool.stok}</span></span>
                            <span className="text-lg font-bold text-primary-600">
                                Rp {parseInt(tool.harga_sewa_per_hari).toLocaleString()}/hari
                            </span>
                        </div>

                        {tool.deskripsi && (
                            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{tool.deskripsi}</p>
                        )}

                        <button
                            disabled={tool.stok === 0}
                            className={`w-full btn ${tool.stok > 0 ? 'btn-primary' : 'btn-secondary opacity-50 cursor-not-allowed'}`}
                        >
                            {tool.stok > 0 ? 'Pinjam' : 'Stok Habis'}
                        </button>
                    </div>
                ))}
            </div>

            {filteredTools.length === 0 && (
                <div className="text-center py-12">
                    <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Tidak ada alat ditemukan</p>
                </div>
            )}
        </div>
    );
};
