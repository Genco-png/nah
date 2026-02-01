# Frontend - Sistem Peminjaman Alat Pendakian

Frontend aplikasi peminjaman alat pendakian menggunakan React, Vite, dan Tailwind CSS.

## 🚀 Fitur Utama

- **Autentikasi**: Login dan Register dengan JWT
- **Role-Based UI**: Tampilan berbeda untuk admin, petugas, dan peminjam
- **Browse Alat**: Filter dan search alat pendakian
- **Peminjaman**: Create peminjaman untuk peminjam
- **Pengembalian**: Workflow 2 langkah (peminjam request → petugas validate)
- **Dashboard**: Overview dan quick actions

## 📋 Prerequisites

- Node.js (v14 atau lebih baru)
- npm atau yarn
- Backend API running di `http://localhost:3000`

## 🛠️ Instalasi

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Konfigurasi Environment (Opsional)

Buat file `.env` jika ingin custom API URL:

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Jalankan Development Server

```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

### 4. Build untuk Production

```bash
npm run build
```

## 🎨 Teknologi

- **React 18**: UI library
- **Vite**: Build tool dan dev server
- **Tailwind CSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **Lucide React**: Icon library

## 📁 Struktur Folder

```
frontend/
├── src/
│   ├── api/
│   │   └── axios.js          # Axios instance dengan interceptors
│   ├── components/
│   │   ├── Navbar.jsx        # Navigation bar
│   │   └── ProtectedRoute.jsx # Route guard
│   ├── context/
│   │   └── AuthContext.jsx   # Auth state management
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── RegisterPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ToolsPage.jsx
│   │   └── MyLoansPage.jsx
│   ├── App.jsx               # Main app dengan routing
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🔐 User Roles

### Peminjam
- Browse dan search alat
- Create peminjaman
- Lihat riwayat peminjaman
- Request pengembalian (tombol "Kembalikan" muncul untuk peminjaman approved)

### Petugas
- Semua akses peminjam
- Approve/reject peminjaman
- Validasi pengembalian

### Admin
- Semua akses petugas
- CRUD kategori
- CRUD alat (dengan upload gambar)
- Manajemen users
- Export laporan

## 📝 Catatan

- Pastikan backend sudah running sebelum menjalankan frontend
- Default credentials: `admin` / `admin123`
- Beberapa halaman masih placeholder (loans management, returns validation, dll)

## 📄 License

MIT
