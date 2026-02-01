# Setup dan Testing Guide

## Masalah Login

Password hash di database.sql sudah diperbaiki. Jika Anda sudah menjalankan database.sql sebelumnya, ikuti langkah berikut:

### Opsi 1: Re-import Database (Recommended)

```bash
# Drop database lama
mysql -u root -p -e "DROP DATABASE IF EXISTS peminjaman_alat;"

# Import ulang dengan password hash yang benar
mysql -u root -p < database/database.sql
```

### Opsi 2: Fix Admin User Saja

```bash
# Jalankan script fix
mysql -u root -p < database/fix_admin.sql
```

## Credentials

- **Username**: `admin`
- **Password**: `admin123`

## Testing Backend

### 1. Cek Backend Running

Backend harus running di `http://localhost:3000`

```bash
cd backend
npm run dev
```

### 2. Test Login via API

Buka browser atau Postman, test endpoint:

**POST** `http://localhost:3000/api/auth/login`

Body (JSON):
```json
{
  "username": "admin",
  "password": "admin123"
}
```

Response sukses:
```json
{
  "message": "Login berhasil",
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "username": "admin",
    "role": "admin"
  }
}
```

## Testing Frontend

### 1. Cek Frontend Running

Frontend harus running di `http://localhost:5173`

```bash
cd frontend
npm run dev
```

### 2. Test Login via Browser

1. Buka `http://localhost:5173`
2. Akan redirect ke `/login`
3. Masukkan:
   - Username: `admin`
   - Password: `admin123`
4. Klik "Masuk"

### 3. Cek Browser Console

Jika masih error, buka Developer Tools (F12) dan cek:
- **Console**: Lihat error message
- **Network**: Cek request ke `/api/auth/login`
  - Status code harus 200
  - Response harus ada token

## Troubleshooting

### Error: "Username atau password salah"

**Penyebab**: Password hash di database tidak cocok

**Solusi**:
```bash
mysql -u root -p < database/fix_admin.sql
```

### Error: "Network Error" atau "ERR_CONNECTION_REFUSED"

**Penyebab**: Backend tidak running

**Solusi**:
```bash
cd backend
npm run dev
```

### Error: "Cannot read property 'data' of undefined"

**Penyebab**: Response dari backend tidak sesuai format

**Solusi**: Cek backend console untuk error message

### Error: CORS

**Penyebab**: CORS configuration

**Solusi**: Pastikan di backend `.env`:
```
FRONTEND_URL=http://localhost:5173
```

## Verifikasi Database

Cek apakah user admin ada:

```sql
USE peminjaman_alat;
SELECT id, username, role, LEFT(password, 20) as password_hash FROM users WHERE username = 'admin';
```

Output harus:
```
+----+----------+-------+----------------------+
| id | username | role  | password_hash        |
+----+----------+-------+----------------------+
|  1 | admin    | admin | $2a$10$92IXUNpkjO0r |
+----+----------+-------+----------------------+
```

## Quick Test Script

Simpan sebagai `test_login.js` di folder backend:

```javascript
const bcrypt = require('bcryptjs');

const password = 'admin123';
const hash = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';

bcrypt.compare(password, hash, (err, result) => {
  console.log('Password match:', result); // Should be true
});
```

Jalankan:
```bash
node test_login.js
```

Harus output: `Password match: true`
