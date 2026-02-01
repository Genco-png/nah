# Backend - Sistem Peminjaman Alat Pendakian

Backend API untuk aplikasi peminjaman alat pendakian menggunakan Node.js, Express, MySQL, dan JWT authentication.

## 🚀 Fitur Utama

- **Autentikasi & Autorisasi**: JWT-based authentication dengan 3 role (admin, petugas, peminjam)
- **Manajemen Kategori**: CRUD kategori alat pendakian
- **Manajemen Alat**: CRUD alat dengan upload gambar
- **Sistem Peminjaman**: Create peminjaman, approve/reject oleh admin/petugas
- **Sistem Pengembalian**: Workflow 2 langkah (peminjam request → petugas validate)
- **Perhitungan Denda Otomatis**: Denda dihitung otomatis jika terlambat
- **Manajemen Stok**: Stok berkurang otomatis saat approve, bertambah saat pengembalian divalidasi
- **Export Laporan**: Export ke Excel untuk laporan peminjaman, pengembalian, dan stok alat

## 📋 Prerequisites

- Node.js (v14 atau lebih baru)
- MySQL (v5.7 atau lebih baru)
- npm atau yarn

## 🛠️ Instalasi

### 1. Clone atau Download Project

```bash
cd backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

Buat database dan import schema:

```bash
mysql -u root -p < ../database/database.sql
```

Atau manual:
1. Buka MySQL client
2. Jalankan semua query di file `../database/database.sql`

### 4. Konfigurasi Environment Variables

Copy file `.env.example` menjadi `.env`:

```bash
copy .env.example .env
```

Edit file `.env` sesuai konfigurasi Anda:

```env
PORT=3000
NODE_ENV=development

FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=peminjaman_alat

JWT_SECRET=your_super_secret_jwt_key_change_in_production

MAX_FILE_SIZE=5242880
```

### 5. Jalankan Server

Development mode (dengan nodemon):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| POST | `/api/auth/register` | Register user baru | No | - |
| POST | `/api/auth/login` | Login user | No | - |
| GET | `/api/auth/me` | Get user profile | Yes | All |

### Categories

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/api/categories` | Get all categories | No | - |
| GET | `/api/categories/:id` | Get category by ID | No | - |
| POST | `/api/categories` | Create category | Yes | Admin |
| PUT | `/api/categories/:id` | Update category | Yes | Admin |
| DELETE | `/api/categories/:id` | Delete category | Yes | Admin |

### Tools

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/api/tools` | Get all tools | No | - |
| GET | `/api/tools?category=:id` | Get tools by category | No | - |
| GET | `/api/tools/:id` | Get tool by ID | No | - |
| POST | `/api/tools` | Create tool (with image) | Yes | Admin |
| PUT | `/api/tools/:id` | Update tool (with image) | Yes | Admin |
| DELETE | `/api/tools/:id` | Delete tool | Yes | Admin |

### Loans

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| POST | `/api/loans` | Create loan | Yes | Peminjam |
| GET | `/api/loans/my-loans` | Get my loans | Yes | Peminjam |
| GET | `/api/loans` | Get all loans | Yes | Admin/Petugas |
| GET | `/api/loans/:id` | Get loan by ID | Yes | All |
| PUT | `/api/loans/:id/approve` | Approve loan | Yes | Admin/Petugas |
| PUT | `/api/loans/:id/reject` | Reject loan | Yes | Admin/Petugas |

### Returns

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| POST | `/api/returns/request` | Request return | Yes | Peminjam |
| GET | `/api/returns` | Get all returns | Yes | Admin/Petugas |
| PUT | `/api/returns/:id/validate` | Validate return | Yes | Admin/Petugas |
| GET | `/api/returns/loan/:loanId` | Get return by loan ID | Yes | All |

### Reports

| Method | Endpoint | Description | Auth | Role |
|--------|----------|-------------|------|------|
| GET | `/api/reports/loans` | Export loans to Excel | Yes | Admin/Petugas |
| GET | `/api/reports/returns` | Export returns to Excel | Yes | Admin/Petugas |
| GET | `/api/reports/tools` | Export tools to Excel | Yes | Admin/Petugas |

## 🔐 Authentication

Semua endpoint yang memerlukan autentikasi harus menyertakan JWT token di header:

```
Authorization: Bearer <your_jwt_token>
```

## 📝 Request Examples

### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

### Create Loan

```bash
POST /api/loans
Authorization: Bearer <token>
Content-Type: application/json

{
  "tanggal_pinjam": "2026-02-01",
  "tanggal_kembali_rencana": "2026-02-05",
  "keterangan": "Untuk pendakian Gunung Semeru",
  "items": [
    {
      "id_tool": 1,
      "jumlah": 2
    },
    {
      "id_tool": 3,
      "jumlah": 1
    }
  ]
}
```

### Upload Tool Image

```bash
POST /api/tools
Authorization: Bearer <token>
Content-Type: multipart/form-data

nama_alat: Tenda Dome 4 Orang
id_kategori: 1
stok: 10
harga_sewa_per_hari: 50000
deskripsi: Tenda waterproof untuk 4 orang
gambar: [file]
```

## 🗂️ Struktur Folder

```
backend/
├── config/
│   ├── db.js              # Database connection
│   └── multer.js          # Multer configuration
├── controllers/
│   ├── authController.js
│   ├── categoryController.js
│   ├── toolController.js
│   ├── loanController.js
│   ├── returnController.js
│   └── reportController.js
├── middleware/
│   ├── authMiddleware.js  # JWT verification
│   └── roleMiddleware.js  # Role-based access control
├── models/
│   ├── User.js
│   ├── Category.js
│   ├── Tool.js
│   ├── Loan.js
│   └── Return.js
├── routes/
│   ├── authRoutes.js
│   ├── categoryRoutes.js
│   ├── toolRoutes.js
│   ├── loanRoutes.js
│   ├── returnRoutes.js
│   └── reportRoutes.js
├── uploads/
│   └── tools/             # Uploaded images
├── .env.example
├── database.sql
├── package.json
├── README.md
└── server.js
```

## 🧪 Testing

Gunakan Postman, Thunder Client, atau tools serupa untuk testing API.

Import collection atau test manual menggunakan contoh request di atas.

## 📦 Dependencies

- **express**: Web framework
- **mysql2**: MySQL client
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variables
- **multer**: File upload
- **xlsx**: Excel export

## 🔧 Troubleshooting

### Database Connection Error

- Pastikan MySQL sudah running
- Cek kredensial di file `.env`
- Pastikan database `peminjaman_alat` sudah dibuat

### Upload Error

- Pastikan folder `uploads/tools` ada dan memiliki permission write
- Cek `MAX_FILE_SIZE` di `.env`

### JWT Error

- Pastikan `JWT_SECRET` sudah diset di `.env`
- Cek format token: `Bearer <token>`

## 📄 License

MIT
