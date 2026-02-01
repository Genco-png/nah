const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testRoleMiddlewareFixes() {
    console.log('=== Testing Role Middleware Fixes ===\n');

    try {
        // 1. Login as peminjam
        console.log('1. Testing Peminjam - Login...');
        const peminjamLogin = await axios.post(`${API_URL}/auth/register`, {
            username: `test_peminjam_${Date.now()}`,
            password: 'test123',
            role: 'peminjam'
        });

        const peminjamToken = (await axios.post(`${API_URL}/auth/login`, {
            username: peminjamLogin.data.user.username,
            password: 'test123'
        })).data.token;

        console.log('✅ Peminjam login berhasil\n');

        // 2. Test peminjam can create loan
        console.log('2. Testing Peminjam - Create Loan...');
        try {
            await axios.post(`${API_URL}/loans`, {
                tanggal_pinjam: '2026-01-30',
                tanggal_kembali_rencana: '2026-02-05',
                keterangan: 'Test loan',
                items: [{ id_tool: 1, jumlah: 1 }]
            }, {
                headers: { Authorization: `Bearer ${peminjamToken}` }
            });
            console.log('✅ Peminjam dapat membuat peminjaman\n');
        } catch (err) {
            console.log('❌ FAILED: Peminjam tidak dapat membuat peminjaman');
            console.log('   Error:', err.response?.data?.message || err.message);
            console.log('');
        }

        // 3. Login as petugas
        console.log('3. Testing Petugas - Login...');
        const petugasToken = (await axios.post(`${API_URL}/auth/login`, {
            username: 'petugas',
            password: 'admin123'
        })).data.token;
        console.log('✅ Petugas login berhasil\n');

        // 4. Test petugas can view loans
        console.log('4. Testing Petugas - View Loans...');
        try {
            const loans = await axios.get(`${API_URL}/loans`, {
                headers: { Authorization: `Bearer ${petugasToken}` }
            });
            console.log(`✅ Petugas dapat melihat peminjaman (${loans.data.length} loans)\n`);
        } catch (err) {
            console.log('❌ FAILED: Petugas tidak dapat melihat peminjaman');
            console.log('   Error:', err.response?.data?.message || err.message);
            console.log('');
        }

        // 5. Test petugas can view returns
        console.log('5. Testing Petugas - View Returns...');
        try {
            const returns = await axios.get(`${API_URL}/returns`, {
                headers: { Authorization: `Bearer ${petugasToken}` }
            });
            console.log(`✅ Petugas dapat melihat pengembalian (${returns.data.length} returns)\n`);
        } catch (err) {
            console.log('❌ FAILED: Petugas tidak dapat melihat pengembalian');
            console.log('   Error:', err.response?.data?.message || err.message);
            console.log('');
        }

        // 6. Login as admin
        console.log('6. Testing Admin - Login...');
        const adminToken = (await axios.post(`${API_URL}/auth/login`, {
            username: 'admin',
            password: 'admin123'
        })).data.token;
        console.log('✅ Admin login berhasil\n');

        // 7. Test admin can add tool
        console.log('7. Testing Admin - Add Tool...');
        try {
            await axios.post(`${API_URL}/tools`, {
                nama_alat: `Test Tool ${Date.now()}`,
                id_kategori: 1,
                stok: 10,
                harga_sewa_per_hari: 25000,
                deskripsi: 'Test tool'
            }, {
                headers: { Authorization: `Bearer ${adminToken}` }
            });
            console.log('✅ Admin dapat menambah alat\n');
        } catch (err) {
            console.log('❌ FAILED: Admin tidak dapat menambah alat');
            console.log('   Error:', err.response?.data?.message || err.message);
            console.log('');
        }

        // 8. Test admin can update user role
        console.log('8. Testing Admin - Update User Role...');
        try {
            await axios.put(`${API_URL}/auth/users/${peminjamLogin.data.user.id}/role`, {
                role: 'petugas'
            }, {
                headers: { Authorization: `Bearer ${adminToken}` }
            });
            console.log('✅ Admin dapat mengupdate role user\n');
        } catch (err) {
            console.log('❌ FAILED: Admin tidak dapat mengupdate role user');
            console.log('   Error:', err.response?.data?.message || err.message);
            console.log('');
        }

        console.log('=== All Tests Completed ✅ ===');

    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
    }
}

testRoleMiddlewareFixes();
