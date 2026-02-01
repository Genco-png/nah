// Test script untuk verifikasi endpoint users
require('dotenv').config();

async function testUsersEndpoint() {
    const baseURL = 'http://localhost:3000/api';

    console.log('=== Testing Users Endpoint ===\n');

    try {
        // 1. Login sebagai admin dulu untuk dapat token
        console.log('1. Login sebagai admin...');
        const loginResponse = await fetch(`${baseURL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: 'admin', password: 'admin123' })
        });

        const loginData = await loginResponse.json();

        if (!loginResponse.ok) {
            console.error('❌ Login gagal:', loginData.message);
            return;
        }

        console.log('✅ Login berhasil');
        console.log('   Token:', loginData.token.substring(0, 20) + '...');
        console.log('   User:', loginData.user.username, '(', loginData.user.role, ')');

        const token = loginData.token;

        // 2. Test GET /auth/users
        console.log('\n2. Test GET /auth/users...');
        const usersResponse = await fetch(`${baseURL}/auth/users`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        const usersData = await usersResponse.json();

        if (!usersResponse.ok) {
            console.error('❌ GET /auth/users gagal:', usersData.message);
            console.error('   Status:', usersResponse.status);
            return;
        }

        console.log('✅ GET /auth/users berhasil');
        console.log('   Jumlah users:', usersData.length);
        console.log('   Users:');
        usersData.forEach(user => {
            console.log(`   - ${user.username} (${user.role}) - ID: ${user.id}`);
        });

        // 3. Test POST /auth/register (tambah user baru)
        console.log('\n3. Test POST /auth/register...');
        const testUsername = 'test_user_' + Date.now();
        const registerResponse = await fetch(`${baseURL}/auth/register`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: testUsername,
                password: 'test123',
                role: 'peminjam'
            })
        });

        const registerData = await registerResponse.json();

        if (!registerResponse.ok) {
            console.error('❌ POST /auth/register gagal:', registerData.message);
            return;
        }

        console.log('✅ POST /auth/register berhasil');
        console.log('   User baru:', registerData.user.username);
        console.log('   ID:', registerData.user.id);

        const newUserId = registerData.user.id;

        // 4. Test DELETE /auth/users/:id
        console.log('\n4. Test DELETE /auth/users/' + newUserId + '...');
        const deleteResponse = await fetch(`${baseURL}/auth/users/${newUserId}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        const deleteData = await deleteResponse.json();

        if (!deleteResponse.ok) {
            console.error('❌ DELETE /auth/users/:id gagal:', deleteData.message);
            return;
        }

        console.log('✅ DELETE /auth/users/:id berhasil');
        console.log('   Message:', deleteData.message);

        console.log('\n=== Semua test PASSED ✅ ===');

    } catch (error) {
        console.error('\n❌ Error:', error.message);
        console.error('\nPastikan:');
        console.error('1. Backend server sudah running di port 3000');
        console.error('2. Database sudah di-setup dengan benar');
        console.error('3. User admin sudah ada di database');
    }
}

testUsersEndpoint();
