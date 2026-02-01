import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function CategoriesPage() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const [formData, setFormData] = useState({ nama_kategori: '' });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await api.get('/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
            alert('Gagal memuat kategori');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editingCategory) {
                await api.put(`/categories/${editingCategory.id}`, formData);
                alert('Kategori berhasil diupdate');
            } else {
                await api.post('/categories', formData);
                alert('Kategori berhasil ditambahkan');
            }

            setShowModal(false);
            setFormData({ nama_kategori: '' });
            setEditingCategory(null);
            fetchCategories();
        } catch (error) {
            console.error('Error saving category:', error);
            alert(error.response?.data?.message || 'Gagal menyimpan kategori');
        }
    };

    const handleEdit = (category) => {
        setEditingCategory(category);
        setFormData({ nama_kategori: category.nama_kategori });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Yakin ingin menghapus kategori ini?')) return;

        try {
            await api.delete(`/categories/${id}`);
            alert('Kategori berhasil dihapus');
            fetchCategories();
        } catch (error) {
            console.error('Error deleting category:', error);
            alert(error.response?.data?.message || 'Gagal menghapus kategori');
        }
    };

    const openAddModal = () => {
        setEditingCategory(null);
        setFormData({ nama_kategori: '' });
        setShowModal(true);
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
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Kelola Kategori</h1>
                <button
                    onClick={openAddModal}
                    className="btn btn-primary"
                >
                    + Tambah Kategori
                </button>
            </div>

            <div className="card">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left p-4">ID</th>
                            <th className="text-left p-4">Nama Kategori</th>
                            <th className="text-left p-4">Dibuat</th>
                            <th className="text-center p-4">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center p-8 text-gray-500">
                                    Belum ada kategori
                                </td>
                            </tr>
                        ) : (
                            categories.map((category) => (
                                <tr key={category.id} className="border-b hover:bg-gray-50">
                                    <td className="p-4">{category.id}</td>
                                    <td className="p-4 font-medium">{category.nama_kategori}</td>
                                    <td className="p-4 text-gray-600">
                                        {new Date(category.created_at).toLocaleDateString('id-ID')}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => handleEdit(category)}
                                                className="btn btn-secondary btn-sm"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(category.id)}
                                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                                            >
                                                Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h2 className="text-2xl font-bold mb-4">
                            {editingCategory ? 'Edit Kategori' : 'Tambah Kategori'}
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-2">Nama Kategori</label>
                                <input
                                    type="text"
                                    value={formData.nama_kategori}
                                    onChange={(e) => setFormData({ nama_kategori: e.target.value })}
                                    className="input-field"
                                    placeholder="Masukkan nama kategori"
                                    required
                                />
                            </div>

                            <div className="flex gap-2 justify-end">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        setEditingCategory(null);
                                        setFormData({ nama_kategori: '' });
                                    }}
                                    className="btn btn-secondary"
                                >
                                    Batal
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    {editingCategory ? 'Update' : 'Simpan'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
