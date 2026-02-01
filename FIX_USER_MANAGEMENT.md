# Fix: User Management Endpoints

## Masalah yang Ditemukan

User melaporkan bahwa fitur kelola users di halaman admin gagal menambah dan mengambil user dari database dengan error "Gagal memuat data users".

## Root Cause

Ada 2 masalah:

### 1. Missing Endpoints
Frontend `UsersPage.jsx` mencoba mengakses endpoint yang tidak ada di backend:
- `GET /api/auth/users` - untuk mengambil daftar semua users
- `DELETE /api/auth/users/:id` - untuk menghapus user

### 2. Bug di roleMiddleware ⚠️
**Masalah utama:** roleMiddleware menggunakan rest parameter `...allowedRoles` tapi dipanggil dengan array `roleMiddleware(['admin'])`.

```javascript
// SEBELUM (SALAH):
function roleMiddleware(...allowedRoles) {  // rest parameter
    // allowedRoles menjadi [['admin']] - array dalam array!
    if (!allowedRoles.includes(req.user.role)) { // selalu false!
```

Ini menyebabkan:
- `allowedRoles` = `[['admin']]` (array dalam array)
- `allowedRoles.includes('admin')` = `false` (karena mencari string 'admin' dalam array yang isinya array)
- Semua request ditolak dengan 403 Forbidden, bahkan untuk admin

## Solusi yang Diimplementasikan

### 1. Update Routes

**File:** [`backend/routes/authRoutes.js`](file:///c:/Users/lab3/Documents/UKK/backend/routes/authRoutes.js)

Menambahkan 2 endpoint baru dengan proteksi admin:

```javascript
// GET /api/auth/users (Admin only)
router.get('/users', authMiddleware, roleMiddleware(['admin']), authController.getAllUsers);

// DELETE /api/auth/users/:id (Admin only)
router.delete('/users/:id', authMiddleware, roleMiddleware(['admin']), authController.deleteUser);
```

### 2. Fix roleMiddleware Bug

**File:** [`backend/middleware/roleMiddleware.js`](file:///c:/Users/lab3/Documents/UKK/backend/middleware/roleMiddleware.js)

```javascript
// SESUDAH (BENAR):
function roleMiddleware(allowedRoles) {  // parameter biasa, bukan rest
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            // Sekarang allowedRoles = ['admin'] (array biasa)
            // allowedRoles.includes('admin') = true ✅
```

### 3. Update User Model

**File:** [`backend/models/User.js`](file:///c:/Users/lab3/Documents/UKK/backend/models/User.js)

Menambahkan 2 method baru:

```javascript
async getAll() {
  const [rows] = await db.query('SELECT id, username, role, created_at FROM users ORDER BY created_at DESC');
  return rows;
}

async deleteById(id) {
  const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
```

### 4. Update Auth Controller

**File:** [`backend/controllers/authController.js`](file:///c:/Users/lab3/Documents/UKK/backend/controllers/authController.js)

Menambahkan 2 controller method:

**getAllUsers:**
- Mengambil semua users dari database
- Hanya admin yang bisa akses (protected by roleMiddleware)
- Return array of users dengan info: id, username, role, created_at

**deleteUser:**
- Validasi user exists
- Proteksi: tidak bisa hapus user dengan role admin
- Hapus user dari database
- Return success message

## Testing yang Sudah Dilakukan ✅

Test menggunakan script `test_users_api.js`:

```
=== Testing Users Endpoint ===

1. Login sebagai admin...
✅ Login berhasil

2. Test GET /auth/users...
✅ GET /auth/users berhasil
   Jumlah users: 3

3. Test POST /auth/register...
✅ POST /auth/register berhasil

4. Test DELETE /auth/users/:id...
✅ DELETE /auth/users/:id berhasil

=== Semua test PASSED ✅ ===
```

## Cara Mengatasi Error

**PENTING: Restart backend server untuk menerapkan perubahan!**

1. **Stop backend server** (tekan Ctrl+C di terminal backend)

2. **Start ulang backend:**
   ```bash
   cd backend
   npm start
   ```

3. **Refresh halaman Users di browser** (F5 atau Ctrl+R)

4. **Test fitur:**
   - Login sebagai admin (`admin` / `admin123`)
   - Buka halaman Users (`/users`)
   - Verifikasi daftar users muncul ✅
   - Tambah user baru ✅
   - Hapus user (bukan admin) ✅

## Files Modified

1. [`backend/routes/authRoutes.js`](file:///c:/Users/lab3/Documents/UKK/backend/routes/authRoutes.js) - Added 2 routes
2. [`backend/middleware/roleMiddleware.js`](file:///c:/Users/lab3/Documents/UKK/backend/middleware/roleMiddleware.js) - **FIXED BUG** ⚠️
3. [`backend/models/User.js`](file:///c:/Users/lab3/Documents/UKK/backend/models/User.js) - Added getAll() and deleteById()
4. [`backend/controllers/authController.js`](file:///c:/Users/lab3/Documents/UKK/backend/controllers/authController.js) - Added getAllUsers() and deleteUser()

## Security Features

- ✅ Endpoint hanya bisa diakses oleh admin (roleMiddleware)
- ✅ Tidak bisa hapus user dengan role admin
- ✅ Validasi user exists sebelum delete
- ✅ Password di-hash otomatis saat registrasi (existing feature)

---

**Status:** ✅ Fixed - Restart backend dan refresh browser untuk menerapkan fix
